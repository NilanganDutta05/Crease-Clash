import test from 'node:test';
import assert from 'node:assert/strict';

import { createStarredRound, STARRED_POSITIONS, STARRED_MULTIPLIER, starredMultiplier, pointsFor, ROUND_SIZE } from '../quiz-engine.js';
import { starredQuestions } from '../starred-questions.js';
import { scoreFcfsQuestion, FCFS_FIRST_POINTS, FCFS_SECOND_POINTS } from '../fcfs.js';

const BASE = Array.from({ length: 40 }, (_, i) => ({ cat: 'IPL TOURNAMENT TRIVIA', q: `base ${i}`, a: ['x'], fact: 'f' }));

test('starred constants', () => {
  assert.deepEqual(STARRED_POSITIONS, [5, 10, 15]);
  assert.equal(STARRED_MULTIPLIER, 2);
});

test('starred bank: ~200 harder starred multi-part questions', () => {
  assert.ok(starredQuestions.length >= 150, `got ${starredQuestions.length}`);
  assert.ok(starredQuestions.length <= 250);
  for (const q of starredQuestions) {
    assert.equal(q.starred, true);
    assert.equal(typeof q.q, 'string'); assert.ok(q.q.length > 0);
    assert.ok(Array.isArray(q.a) && q.a.length > 0);
    assert.equal(q.cat, 'IPL STARRED');
    assert.ok(Array.isArray(q.parts) && q.parts.length >= 2, 'starred should be multi-part');
    for (const p of q.parts) { assert.ok(p.label); assert.ok(Array.isArray(p.answers) && p.answers.length > 0); }
  }
});

test('starred multiplier: 2x for starred, 1x otherwise; double points', () => {
  assert.equal(starredMultiplier({ starred: true }), 2);
  assert.equal(starredMultiplier({ starred: false }), 1);
  assert.equal(starredMultiplier({}), 1);
  assert.equal(pointsFor({ starred: true }, 1), 2);
  assert.equal(pointsFor({ starred: true }, 3), 6);
  assert.equal(pointsFor({}, 3), 3);
});

test('createStarredRound: 15 Qs; starred at positions 5/10/15 from starred bank', () => {
  const { round } = createStarredRound(BASE, starredQuestions, new Set(), () => 0.5);
  assert.equal(round.length, ROUND_SIZE);
  assert.deepEqual(STARRED_POSITIONS.map(p => round[p - 1].starred), [true, true, true]);
  // starred positions are sourced from starred bank
  const starredSet = new Set(starredQuestions.map(q => q.q));
  for (const p of STARRED_POSITIONS) assert.ok(starredSet.has(round[p - 1].q));
  // non-starred positions not starred
  round.forEach((q, i) => { if (!STARRED_POSITIONS.includes(i + 1)) assert.ok(!q.starred); });
});

test('FCFS + starred: first +3/second +2 doubled at starred question', () => {
  // starred flag carried on submissions
  const r = scoreFcfsQuestion([
    { playerId: 'a', order: 0, correct: true, starred: true },
    { playerId: 'b', order: 1, correct: true, starred: true },
  ], 3, ['a', 'b', 'c']);
  assert.equal(r.points.a, FCFS_FIRST_POINTS * 2); // +6
  assert.equal(r.points.b, FCFS_SECOND_POINTS * 2); // +4
  assert.equal(r.points.c, 0);
  assert.equal(r.starred, true);
});
