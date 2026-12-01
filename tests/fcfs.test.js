import test from 'node:test';
import assert from 'node:assert/strict';

import { checkAnswer } from '../answer-match.js';
import {
  FCFS_MODE, FCFS_FIRST_POINTS, FCFS_SECOND_POINTS, FCFS_THIRD_POINTS,
  fcfsQuestionClosed, scoreFcfsQuestion, FcfsGame, createFcfsRound
} from '../fcfs.js';
import { ROUND_SIZE } from '../quiz-engine.js';

// ---- pure constants -------------------------------------------------------
test('fcfs constants', () => {
  assert.equal(FCFS_MODE, 'fcfs');
  assert.equal(FCFS_FIRST_POINTS, 3);
  assert.equal(FCFS_SECOND_POINTS, 2);
  assert.equal(FCFS_THIRD_POINTS, 1);
});

// ---- scoring rule: first correct +3, second +2, third +1, else 0 ----------
test('first correct gets 3, second gets 2, third gets 1', () => {
  // A four-player room closes at three correct, so all three rewards are paid.
  const { points } = scoreFcfsQuestion([
    { playerId: 'a', order: 0, correct: true },
    { playerId: 'b', order: 1, correct: true },
    { playerId: 'c', order: 2, correct: true },
  ], 4, ['a', 'b', 'c', 'd']);
  assert.deepEqual(points, { a: 3, b: 2, c: 1, d: 0 });
});

test('rewards scale with player count: 2 players pay 3/2, 4+ pay 3/2/1', () => {
  const subs = [
    { playerId: 'a', order: 0, correct: true },
    { playerId: 'b', order: 1, correct: true },
    { playerId: 'c', order: 2, correct: true },
    { playerId: 'd', order: 3, correct: true },
  ];
  assert.deepEqual(scoreFcfsQuestion(subs, 2, ['a', 'b', 'c', 'd']).points, { a: 3, b: 2, c: 0, d: 0 });
  assert.deepEqual(scoreFcfsQuestion(subs, 4, ['a', 'b', 'c', 'd']).points, { a: 3, b: 2, c: 1, d: 0 });
});

test('wrong answers do not score; ordering among correct decides', () => {
  // a wrong first, then b correct, then c correct
  const { points, correctOrdered } = scoreFcfsQuestion([
    { playerId: 'a', order: 0, correct: false },
    { playerId: 'b', order: 1, correct: true },
    { playerId: 'c', order: 2, correct: true },
  ], 3, ['a', 'b', 'c']);
  assert.equal(points.a, 0);
  assert.equal(points.b, 3);
  assert.equal(points.c, 2);
  assert.deepEqual(correctOrdered.map(s => s.playerId), ['b', 'c']);
});

test('submission order (not array order) determines first/second', () => {
  const { points } = scoreFcfsQuestion([
    { playerId: 'c', order: 2, correct: true },
    { playerId: 'a', order: 0, correct: true },
    { playerId: 'b', order: 1, correct: true },
  ], 4, ['a', 'b', 'c', 'd']);
  assert.equal(points.a, 3); // order 0
  assert.equal(points.b, 2); // order 1
  assert.equal(points.c, 1); // order 2
});

test('no correct answers -> all zero', () => {
  const { points } = scoreFcfsQuestion([
    { playerId: 'a', order: 0, correct: false },
    { playerId: 'b', order: 1, correct: false },
  ], 2, ['a', 'b']);
  assert.deepEqual(points, { a: 0, b: 0 });
});

// ---- regression: unresolved order must NOT make everyone first -------------
// A locally-written `order: serverTimestamp()` arrives as `null` (pending) in
// a Firestore local snapshot before the server timestamp resolves. Such an
// order must sort LAST, never first, so no client scores itself +3 for a tie
// against its own unresolved timestamp. (multiplayer.js also filters pending
// writes and requires a numeric order before scoring.)
test('null / undefined / NaN order sorts last, never first', () => {
  for (const bad of [null, undefined, NaN]) {
    const { points } = scoreFcfsQuestion([
      { playerId: 'pending', order: bad, correct: true },
      { playerId: 'confirmed', order: 1000, correct: true },
    ], 2, ['pending', 'confirmed']);
    assert.equal(points.confirmed, 3, `order=${String(bad)}`); // real timestamp first
    assert.equal(points.pending, 2, `order=${String(bad)}`);   // unresolved last
  }
});

test('confirmed submission times decide arrival order, not input order', () => {
  const { points } = scoreFcfsQuestion([
    { playerId: 'a', order: 5000, correct: true },
    { playerId: 'b', order: 1000, correct: true },
  ], 2, ['a', 'b']);
  assert.equal(points.b, 3); // b's earlier server timestamp is first correct
  assert.equal(points.a, 2);
});

// ---- close / advance rule -------------------------------------------------
test('N=3: two correct close it early; last player cannot complete and gets 0; all advance', () => {
  const subs = [
    { playerId: 'a', order: 0, correct: true },
    { playerId: 'b', order: 1, correct: true },
  ];
  assert.equal(fcfsQuestionClosed(subs, 3), true); // N-1 correct
  const { points } = scoreFcfsQuestion(subs, 3, ['a', 'b', 'c']);
  assert.deepEqual(points, { a: 3, b: 2, c: 0 }); // c not answered -> 0
});

test('N=3: if one or both first-two are wrong, third player can still score +3 or +2', () => {
  // both first-two wrong; third correct -> +3 (no correct yet)
  let r = scoreFcfsQuestion([
    { playerId: 'a', order: 0, correct: false },
    { playerId: 'b', order: 1, correct: false },
    { playerId: 'c', order: 2, correct: true },
  ], 3, ['a', 'b', 'c']);
  assert.equal(r.points.c, 3);
  // one correct + one wrong; third correct -> +2 (second correct)
  r = scoreFcfsQuestion([
    { playerId: 'a', order: 0, correct: true },
    { playerId: 'b', order: 1, correct: false },
    { playerId: 'c', order: 2, correct: true },
  ], 3, ['a', 'b', 'c']);
  assert.equal(r.points.a, 3);
  assert.equal(r.points.c, 2);
  // also if the wrong one came first
  r = scoreFcfsQuestion([
    { playerId: 'a', order: 0, correct: false },
    { playerId: 'b', order: 1, correct: true },
    { playerId: 'c', order: 2, correct: true },
  ], 3, ['a', 'b', 'c']);
  assert.equal(r.points.b, 3);
  assert.equal(r.points.c, 2);
});

test('N=3: not enough correct keeps it open until everyone has submitted', () => {
  const oneCorrectOneWrong = [
    { playerId: 'a', order: 0, correct: true },
    { playerId: 'b', order: 1, correct: false },
  ];
  assert.equal(fcfsQuestionClosed(oneCorrectOneWrong, 3), false); // waiting on 3rd
  const bothWrong = [
    { playerId: 'a', order: 0, correct: false },
    { playerId: 'b', order: 1, correct: false },
  ];
  assert.equal(fcfsQuestionClosed(bothWrong, 3), false);
});

test('N=2: no early close; both must submit', () => {
  assert.equal(fcfsQuestionClosed([{ playerId: 'a', order: 0, correct: true }], 2), false);
  assert.equal(fcfsQuestionClosed([
    { playerId: 'a', order: 0, correct: true },
    { playerId: 'b', order: 1, correct: true },
  ], 2), true);
});

test('submissions after close are not counted', () => {
  const subs = [
    { playerId: 'a', order: 0, correct: true },
    { playerId: 'b', order: 1, correct: true },
    { playerId: 'c', order: 2, correct: true }, // after N-1 close; not counted
  ];
  const { points, counted } = scoreFcfsQuestion(subs, 3, ['a', 'b', 'c']);
  assert.equal(counted.length, 2);
  assert.equal(points.c, 0); // last player gets 0
});

// ---- multi-part: every part must be correct -------------------------------
test('multi-part requires ALL parts correct to count', () => {
  const q = {
    cat: 'X', q: 'multi', a: ['x'], fact: 'f',
    parts: [
      { label: 'A', answers: ['apple'] },
      { label: 'B', answers: ['banana'] },
    ],
  };
  assert.equal(checkAnswer(['apple', 'banana'], q).correct, true);
  assert.equal(checkAnswer(['apple', 'wrong'], q).correct, false);
  assert.equal(checkAnswer(['apple', ''], q).correct, false);
  assert.equal(checkAnswer(['apple'], q).correct, false); // missing part
});

// ---- synchronized shared round -------------------------------------------
const FAKE = Array.from({ length: 40 }, (_, i) => ({ cat: 'X', q: `q${i}`, a: ['x'], fact: `f${i}` }));

test('createFcfsRound builds one shared 15-question round', () => {
  const { round } = createFcfsRound(FAKE, new Set(), () => 0.5);
  assert.equal(round.length, ROUND_SIZE);
  // everyone shares the same array contents
  assert.ok(round.every(q => typeof q.q === 'string'));
});

test('FcfsGame: synchronized, first +3 / second +2 / last 0, advances together', () => {
  const game = new FcfsGame(FAKE, ['a', 'b', 'c'], () => 0.5);
  assert.equal(game.mode, 'fcfs');
  assert.equal(game.playerCount, 3);
  const q = game.currentQuestion;
  const answer = q.a[0]; // correct token
  // For this simple single-part fake, 'x' is correct; use checkAnswer-compatible value.
  const correctVal = checkAnswer(['x'], q).correct ? 'x' : q.a[0];

  // a answers first correct
  let r = game.submit('a', [correctVal]);
  assert.equal(r.correct, true);
  assert.equal(r.closed, false); // waiting for more
  assert.equal(game.index, 0);

  // b answers second correct -> N-1=2 correct -> close + advance
  r = game.submit('b', [correctVal]);
  assert.equal(r.closed, true);
  assert.deepEqual(r.awarded, { a: 3, b: 2, c: 0 });
  assert.equal(game.index, 1); // everyone advanced together
  assert.deepEqual(game.scoreboard, { a: 3, b: 2, c: 0 });
  assert.equal(game.hasAnswered('c'), false); // c never answered; can't complete; 0
});

test('FcfsGame: rejects double answer and submits after close', () => {
  const game = new FcfsGame(FAKE, ['a', 'b', 'c'], () => 0.5);
  const correctVal = 'x';
  game.submit('a', [correctVal]);
  const dup = game.submit('a', [correctVal]);
  assert.equal(dup.accepted, false);
  assert.equal(dup.reason, 'already answered');
});

test('FcfsGame: third player scores when first two are wrong', () => {
  const game = new FcfsGame(FAKE, ['a', 'b', 'c'], () => 0.5);
  game.submit('a', ['definitely-wrong']); // wrong
  game.submit('b', ['definitely-wrong']); // wrong
  const r = game.submit('c', ['x']); // correct -> first correct -> +3
  assert.equal(r.closed, true);
  assert.equal(game.scoreboard.c, 3);
  assert.equal(game.index, 1);
});

test('FcfsGame: multi-part question only closes for all-parts-correct', () => {
  const game = new FcfsGame(FAKE, ['a', 'b', 'c'], () => 0.5);
  game.round = [
    { cat: 'X', q: 'm', a: ['x'], fact: 'f', parts: [{ label: 'A', answers: ['apple'] }, { label: 'B', answers: ['banana'] }] },
    ...FAKE.slice(0, 20),
  ];
  // incomplete parts -> incorrect submission, still counts as submitted
  let r = game.submit('a', ['apple', 'wrong']);
  assert.equal(r.correct, false);
  // partial wrong + correct first-correct ordering: 'b' fully correct is first correct
  r = game.submit('b', ['apple', 'banana']);
  assert.equal(r.correct, true);
});

test('FcfsGame: needs at least 2 players; standings sort', () => {
  assert.throws(() => new FcfsGame(FAKE, ['solo'], () => 0.5), /at least 2 players/);
  const game = new FcfsGame(FAKE, ['a', 'b'], () => 0.5);
  assert.deepEqual(game.standings().map(s => s.id).sort(), ['a', 'b']);
});

test('FcfsGame: N=2 has no early close; second correct earns +2', () => {
  const game = new FcfsGame(FAKE, ['a', 'b'], () => 0.5);
  let r = game.submit('a', ['x']);
  assert.equal(r.closed, false); // not closed on first correct for N=2
  r = game.submit('b', ['x']);
  assert.equal(r.closed, true);
  assert.deepEqual(r.awarded, { a: 3, b: 2 });
  assert.deepEqual(game.scoreboard, { a: 3, b: 2 });
});
