import test from 'node:test';
import assert from 'node:assert/strict';

import { matchesAnswer, checkAnswer } from '../answer-match.js';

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

test('keyword phrases are accepted from long answers', () => {
  const answer = ['He bowled a wicket maiden over that included a hat trick'];

  assert.equal(matchesAnswer('hat trick', answer), true);
  assert.equal(matchesAnswer('wicket maiden', answer), true);
  assert.equal(matchesAnswer('maiden over', answer), true);
  assert.equal(matchesAnswer('included a hat trick', answer), true);
  assert.equal(matchesAnswer('hat trick maiden', answer), false);
  assert.equal(matchesAnswer('hat trickks', answer), false);
});

test('each part of a multi-part question is checked against its own answers', () => {
  const question = {
    a: ['- bowler: amit mishra', 'amit mishra', 'sunrisers hyderabad', 'delhi daredevils', 'ashoke dinda'],
    parts: [
      { label: 'Bowler', answers: ['amit mishra'] },
      { label: '2008 franchise', answers: ['delhi daredevils'] },
      { label: '2013 franchise', answers: ['sunrisers hyderabad'] },
      { label: 'Batsman', answers: ['ashoke dinda'] }
    ]
  };

  const all = checkAnswer(['Amit Mishra', 'Delhi Daredevils', 'Sunrisers Hyderabad', 'Ashoke Dinda'], question);
  assert.equal(all.correct, true);
  assert.deepEqual(all.results, [true, true, true, true]);

  const wrong = checkAnswer(['Kohli', 'Delhi Daredevils', 'Sunrisers Hyderabad', 'Ashoke Dinda'], question);
  assert.equal(wrong.correct, false);
  assert.deepEqual(wrong.results, [false, true, true, true]);

  const incomplete = checkAnswer(['Amit Mishra'], question);
  assert.equal(incomplete.correct, false);
});

test('single-part questions only need their one answer', () => {
  const question = { a: ['Virat Kohli'] };
  assert.equal(checkAnswer(['Kohli'], question).correct, true);
  assert.equal(checkAnswer(['Rohit'], question).correct, false);
});

test('spelling mistakes are still rejected', () => {
  assert.equal(matchesAnswer('Kohlii', ['Virat Kohli']), false);
  assert.equal(matchesAnswer('Balgi', ['Lakshmipathy Balaji']), false);
  assert.equal(matchesAnswer('Cska', ['Chennai Super Kings']), false);
  assert.equal(matchesAnswer('  ', ['Virat Kohli']), false);
});
