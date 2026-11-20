import test from 'node:test';
import assert from 'node:assert/strict';

import { matchesAnswer } from '../answer-match.js';

test('the exact answer still matches, ignoring case, accents and punctuation', () => {
  assert.equal(matchesAnswer('Virat Kohli', ['virat kohli']), true);
  assert.equal(matchesAnswer('AB de Villiers', ['AB de Villiers']), true);
  assert.equal(matchesAnswer('Mumbai', ['Mumbai!']), true);
});

test('a player first name or surname from the answer is accepted', () => {
  assert.equal(matchesAnswer('Kohli', ['Virat Kohli']), true);
  assert.equal(matchesAnswer('virat', ['Virat Kohli']), true);
  assert.equal(matchesAnswer('Balaji', ['Lakshmipathy Balaji']), true);
  assert.equal(matchesAnswer('Lakshmipathy', ['Lakshmipathy Balaji']), true);
  assert.equal(matchesAnswer('Dhoni', ['Mahendra Singh Dhoni']), true);
  assert.equal(matchesAnswer('Singh', ['Mahendra Singh Dhoni']), true);
});

test('franchise short names are accepted for their full name', () => {
  assert.equal(matchesAnswer('CSK', ['Chennai Super Kings']), true);
  assert.equal(matchesAnswer('mi', ['Mumbai Indians']), true);
  assert.equal(matchesAnswer('RCB', ['Royal Challengers Bengaluru']), true);
  assert.equal(matchesAnswer('rcb', ['Royal Challengers Bangalore']), true);
  assert.equal(matchesAnswer('KKR', ['Kolkata Knight Riders']), true);
  assert.equal(matchesAnswer('SRH', ['Sunrisers Hyderabad']), true);
  assert.equal(matchesAnswer('KXIP', ['Kings XI Punjab']), true);
  assert.equal(matchesAnswer('PBKS', ['Punjab Kings']), true);
});

test('names and short names that do not belong to the answer are rejected', () => {
  assert.equal(matchesAnswer('Kohli', ['Lakshmipathy Balaji']), false);
  assert.equal(matchesAnswer('CSK', ['Mumbai Indians']), false);
  assert.equal(matchesAnswer('Sachin', ['Ricky Ponting']), false);
});

test('generic words in a long answer are not mistaken for names', () => {
  assert.equal(matchesAnswer('cricket', ['The Indian Cricket League (ICL); Lalit Modi; 2008']), false);
  assert.equal(matchesAnswer('indian', ['Highest individual score by an Indian batsman']), false);
  assert.equal(matchesAnswer('score', ['The highest individual score by an Indian']), false);
  assert.equal(matchesAnswer('ICL', ['The Indian Cricket League (ICL); Lalit Modi; 2008']), true);
});

test('spelling mistakes are still rejected', () => {
  assert.equal(matchesAnswer('Kohlii', ['Virat Kohli']), false);
  assert.equal(matchesAnswer('Balgi', ['Lakshmipathy Balaji']), false);
  assert.equal(matchesAnswer('Cska', ['Chennai Super Kings']), false);
  assert.equal(matchesAnswer('  ', ['Virat Kohli']), false);
});
