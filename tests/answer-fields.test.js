import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import { tournamentQuestions } from '../app_bank.js';
import { iconicQuestions } from '../iconic-moments.js';
import { historyQuestions } from '../history-questions.js';
import { checkAnswer } from '../answer-match.js';
import { answerFields } from '../answer-ui.js';

const bank = [...tournamentQuestions, ...iconicQuestions, ...historyQuestions];
const appSource = readFileSync(new URL('../app.js', import.meta.url), 'utf8');
const multiSource = readFileSync(new URL('../multiplayer.js', import.meta.url), 'utf8');

test('the active bank parses all 900 questions', () => {
  assert.equal(bank.length, 900);
  assert.equal(new Set(bank.map(question => question.q)).size, 900);
});

test('every rendered answer box has a placeholder and an accepted answer', () => {
  const failures = [];
  for (const question of bank) {
    const fields = answerFields(question);
    if (!fields.length) { failures.push({ q: question.q.slice(0, 60), problem: 'no fields' }); continue; }
    for (const field of fields) {
      if (!field.placeholder) failures.push({ q: question.q.slice(0, 60), problem: 'no placeholder' });
      if (!field.answers.length) failures.push({ q: question.q.slice(0, 60), problem: 'no answers', label: field.label });
    }
  }
  assert.deepEqual(failures, []);
});

test('every accepted answer in every box is accepted by the scorer', () => {
  const failures = [];
  let checks = 0;
  for (const question of bank) {
    const fields = answerFields(question);
    const values = fields.map(field => field.answers[0]);
    for (let index = 0; index < fields.length; index += 1) {
      for (const answer of fields[index].answers) {
        values[index] = answer;
        checks += 1;
        if (!checkAnswer(values, question).correct) {
          failures.push({ q: question.q.slice(0, 60), label: fields[index].label, answer });
        }
      }
      values[index] = fields[index].answers[0];
    }
  }
  assert.ok(checks >= 900);
  assert.deepEqual(failures, []);
});

test('multi-answer parts get one labelled placeholder per answer', () => {
  const expanded = bank.filter(question => question.parts?.length && answerFields(question).length > question.parts.length);
  assert.ok(expanded.length >= 10, `only ${expanded.length} questions expanded`);
  for (const question of expanded) {
    const fields = answerFields(question);
    const labels = fields.map(field => field.placeholder);
    assert.equal(new Set(labels).size, labels.length, `duplicate placeholders for ${question.q.slice(0, 60)}`);
  }
  assert.match(appSource, /answerFields\(item\)/);
  assert.match(multiSource, /answerFields\(item\)/);
});

test('starred bank is also fully answerable', async () => {
  const { starredQuestions } = await import('../starred-questions.js');
  const failures = [];
  for (const question of starredQuestions) {
    const fields = answerFields(question);
    if (!checkAnswer(fields.map(field => field.answers[0]), question).correct) {
      failures.push(question.q.slice(0, 60));
    }
  }
  assert.deepEqual(failures, []);
});
