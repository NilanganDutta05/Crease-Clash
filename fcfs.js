// FCFS ("first-come-first-served") quiz mode.
//
// Separate scoring mode alongside solo and current multiplayer.
//
// - Every player sees the SAME question at the SAME time (synchronized round);
//   the round advances for everyone together.
// - Scoring per question: first CORRECT +3, second +2, third +1, everyone else 0.
//   The reward list is capped by the player count, so a two-player room pays
//   +3/+2 and a room of three or more pays +3/+2/+1.
// - A correct answer counts only if EVERY part is correct (multi-part questions).
// - Close / advance rule for N players:
//     * question stays open until all N have submitted, OR
//     * it closes early once N-1 players have answered correctly (N >= 3);
//       a player who has not answered yet then CANNOT complete the answer,
//       scores 0, and still advances ("the last player doesn't get to complete
//       the answer and gets 0"); OR
//     * if not enough players are correct, remaining players CAN still answer
//       and earn the next reward in +3 / +2 / +1 order.
//     * for N = 2 there is no early close; both must submit.
//
// Pure and synchronous (no Firebase): feed it ordered submissions.

import { createRound, starredMultiplier } from './quiz-engine.js';
import { checkAnswer } from './answer-match.js';

export const FCFS_MODE = 'fcfs';
export const FCFS_POINTS = [3, 2, 1];
export const FCFS_FIRST_POINTS = FCFS_POINTS[0];
export const FCFS_SECOND_POINTS = FCFS_POINTS[1];
export const FCFS_THIRD_POINTS = FCFS_POINTS[2];

const asCount = n => (Number.isFinite(n) ? Math.max(0, Math.floor(n)) : 0);

/**
 * Stable order by submission time. `order` ascending; ties keep input order.
 * A missing/NaN `order` (e.g. an unresolved server timestamp) sorts LAST, not
 * first, so it can never make a submission appear to have arrived earliest.
 */
const orderKey = s => (typeof s.order === 'number' && !Number.isNaN(s.order) ? s.order : Number.POSITIVE_INFINITY);
function orderedSubmissions(submissions) {
  return [...(submissions || [])]
    .map((s, i) => ({ ...s, _i: i }))
    .sort((a, b) => (orderKey(a) - orderKey(b)) || (a._i - b._i))
    .map(({ _i, ...s }) => s);
}

/** Is the current question closed for further answers? */
export function fcfsQuestionClosed(submissions, playerCount) {
  const n = asCount(playerCount);
  const subs = orderedSubmissions(submissions);
  if (subs.length >= n) return true;
  const correct = subs.filter(s => s.correct).length;
  if (n >= 3 && correct >= n - 1) return true; // N-1 correct -> last can't complete
  return false;
}

/**
 * Count only submissions that arrived before the question closed, in order.
 */
export function fcfsCountedSubmissions(submissions, playerCount) {
  const n = asCount(playerCount);
  const counted = [];
  for (const s of orderedSubmissions(submissions)) {
    counted.push(s);
    if (fcfsQuestionClosed(counted, n)) break;
  }
  return counted;
}

/**
 * Per-question points. { [playerId]: number }. All listed players default 0.
 * Correct answers in arrival order earn +3, +2, +1 (capped by player count);
 * everyone else, including a last/non-submitter, gets 0.
 */
export function scoreFcfsQuestion(submissions, playerCount, playerIds) {
  const n = asCount(playerCount);
  const counted = fcfsCountedSubmissions(submissions, n);
  const ids = playerIds && playerIds.length
    ? [...playerIds]
    : [...new Set([...(submissions || []).map(s => s.playerId), ...counted.map(s => s.playerId)])];
  const points = Object.fromEntries(ids.map(id => [id, 0]));
  const correctOrdered = counted.filter(s => s.correct);
  // starred (harder) questions give double points
  const mult = correctOrdered.length ? starredMultiplier(correctOrdered[0]) : 1;
  const rewards = FCFS_POINTS.slice(0, Math.min(n, FCFS_POINTS.length));
  correctOrdered.forEach((submission, rank) => {
    if (rank < rewards.length) {
      points[submission.playerId] = (points[submission.playerId] || 0) + rewards[rank] * mult;
    }
  });
  return { points, counted, correctOrdered, closed: fcfsQuestionClosed(counted, n), starred: mult > 1 };
}

/** Build a synchronized shared round (same 15 questions for everyone). */
export function createFcfsRound(questions, seenQuestionIds = new Set(), random = Math.random) {
  return createRound(questions, seenQuestionIds, random);
}

/**
 * In-memory synchronized FCFS game. No Firebase; suitable for local play,
 * tests, or wrapping a transport. `submit` is called in real submission order.
 */
export class FcfsGame {
  constructor(questions, playerIds, random = Math.random) {
    if (!Array.isArray(playerIds) || playerIds.length < 2) {
      throw new Error('FCFS needs at least 2 players.');
    }
    this.mode = FCFS_MODE;
    this.playerIds = [...playerIds];
    this.round = createFcfsRound(questions, new Set(), random).round;
    this.index = 0;
    this.score = Object.fromEntries(this.playerIds.map(id => [id, 0]));
    this._order = 0;
    this._submissions = []; // for the current question
  }

  get currentQuestion() { return this.round[this.index]; }
  get playerCount() { return this.playerIds.length; }
  get finished() { return this.index >= this.round.length; }
  get submissions() { return orderedSubmissions(this._submissions); }
  get scoreboard() { return { ...this.score }; }

  /** Is the current question already closed to further answers? */
  isClosed() { return !this.finished && fcfsQuestionClosed(this._submissions, this.playerCount); }

  hasAnswered(playerId) { return this._submissions.some(s => s.playerId === playerId); }

  /**
   * Submit `values` (array matching parts; single-part uses [answer]).
   * Returns { accepted, correct, closed, awarded?, scoreboard?, reason? }.
   */
  submit(playerId, values) {
    if (this.finished) return { accepted: false, reason: 'match finished', closed: true };
    if (!this.playerIds.includes(playerId)) return { accepted: false, reason: 'not a player', closed: this.isClosed() };
    if (this.isClosed()) return { accepted: false, reason: 'question closed', closed: true };
    if (this.hasAnswered(playerId)) return { accepted: false, reason: 'already answered', closed: this.isClosed() };

    const list = Array.isArray(values) ? values : [values];
    const item = this.currentQuestion;
    const { correct } = checkAnswer(list, item);
    this._submissions.push({ playerId, order: this._order, correct, starred: !!item.starred });
    this._order += 1;

    if (!fcfsQuestionClosed(this._submissions, this.playerCount)) {
      return { accepted: true, correct, closed: false };
    }
    return { accepted: true, correct, ...this._settle() };
  }

  /** Apply per-question points and advance everyone together. */
  _settle() {
    const { points } = scoreFcfsQuestion(this._submissions, this.playerCount, this.playerIds);
    for (const id of this.playerIds) this.score[id] = (this.score[id] || 0) + (points[id] || 0);
    const awarded = { ...points };
    this.index += 1;
    this._submissions = [];
    return { closed: true, awarded, scoreboard: this.scoreboard };
  }

  /** Standings sorted high->low, name-stable. */
  standings() {
    return [...this.playerIds]
      .map(id => ({ id, score: this.score[id] || 0 }))
      .sort((a, b) => b.score - a.score || String(a.id).localeCompare(String(b.id)));
  }
}
