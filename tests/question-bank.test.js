import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import { tournamentQuestions } from '../app_bank.js';
import { iconicQuestions } from '../iconic-moments.js';
import { historyQuestions } from '../history-questions.js';
import { createRound } from '../quiz-engine.js';

const appSource = readFileSync(new URL('../app.js', import.meta.url), 'utf8');
const masterSource = readFileSync(new URL('../IPL_MASTER_QUESTION_BANK.md', import.meta.url), 'utf8');
const htmlSource = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const liveBankDeclaration = appSource.match(/const bank = \[[\s\S]*?\];+(?=\s*\n\s*bank\.push)/);
assert.ok(liveBankDeclaration, 'app.js must contain the active tournament question bank');
const liveTournamentQuestions = new Function(`${liveBankDeclaration[0]}; return bank;`)();
const questionBank = [...liveTournamentQuestions, ...iconicQuestions, ...historyQuestions];

// Same normalisation the game uses when checking a typed answer.
const normalize = text => (text || '')
  .normalize('NFD')
  .replace(/\p{M}/gu, '')
  .toLowerCase()
  .replace(/[^a-z0-9 ]/g, ' ')
  .replace(/\s+/g, ' ')
  .trim();

// Every entry of the current markdown bank, keyed on its prose question. The
// file may keep an older bold-headed draft; plain-headed entries replace it.
const masterHeaders = [...masterSource.matchAll(/^(?:###\s*)?Q(\d+)\. Level \d+\s*[—–-]\s*[^\n]+/gm)];
const currentNumbers = new Set(
  masterHeaders.filter(match => !match[0].startsWith('###')).map(match => Number(match[1]))
);
const masterQuestions = masterHeaders.flatMap((header, index) => {
  if (header[0].startsWith('###') && currentNumbers.has(Number(header[1]))) return [];
  const end = index + 1 < masterHeaders.length ? masterHeaders[index + 1].index : masterSource.length;
  const block = masterSource.slice(header.index + header[0].length, end);
  return [block.split(/\*{0,2}Answer:\*{0,2}/)[0].trim()];
});

const answerBox = htmlSource.match(/<input id="answer"[^>]*>/);
assert.ok(answerBox, 'index.html must contain the solo answer input');
const answerBoxLength = Number(answerBox[0].match(/maxlength="(\d+)"/)[1]);
assert.ok(answerBoxLength > 0, 'the answer input must declare a maxlength');

test('the generated tournament bank and the browser bank remain identical', () => {
  assert.deepEqual(liveTournamentQuestions, tournamentQuestions);
});

test('every question-bank module imports and every question has a playable shape', () => {
  assert.ok(questionBank.length >= 200);

  for (const question of questionBank) {
    assert.equal(typeof question.cat, 'string');
    assert.ok(question.cat.length > 0);
    assert.equal(typeof question.q, 'string');
    assert.ok(question.q.length > 0);
    assert.ok(Array.isArray(question.a));
    assert.ok(question.a.length > 0);
    assert.ok(question.a.every(answer => typeof answer === 'string' && answer.trim().length > 0));
    assert.equal(typeof question.fact, 'string');
  }
});

test('a generated round contains 15 distinct questions from the active bank', () => {
  const { round } = createRound(questionBank, new Set(), () => 0.5);

  assert.equal(round.length, 15);
  assert.equal(new Set(round.map(question => question.q)).size, 15);
  assert.ok(round.every(question => questionBank.includes(question)));
});

test('successive rounds cover the entire bank before resetting the seen pool', () => {
  let seen = new Set();
  const played = [];

  for (let roundNumber = 0; roundNumber < Math.floor(questionBank.length / 15); roundNumber += 1) {
    const { round, nextSeenQuestionIds } = createRound(questionBank, seen);
    assert.ok(round.every(question => !seen.has(question.q)));
    seen = nextSeenQuestionIds;
    played.push(...round);
  }

  assert.equal(new Set(played.map(question => question.q)).size, played.length);

  const remaining = questionBank.filter(question => !seen.has(question.q));
  const { round: rolloverRound } = createRound(questionBank, seen);
  assert.ok(remaining.every(question => rolloverRound.includes(question)));
  assert.equal(new Set([...played, ...rolloverRound].map(question => question.q)).size, questionBank.length);
});

test('round generation resets only when fewer than 15 unseen questions remain', () => {
  const seen = new Set(questionBank.slice(0, questionBank.length - 14).map(question => question.q));
  const { round, nextSeenQuestionIds } = createRound(questionBank, seen);

  assert.equal(round.length, 15);
  assert.equal(seen.size, questionBank.length - 14);
  assert.ok(questionBank.slice(questionBank.length - 14).every(question => round.includes(question)));
  assert.equal(nextSeenQuestionIds.size, 15);
});

test('a fully seen legacy pool starts a fresh playable cycle', () => {
  const seen = new Set(questionBank.map(question => question.q));
  const { round, nextSeenQuestionIds } = createRound(questionBank, seen);

  assert.equal(round.length, 15);
  assert.equal(new Set(round.map(question => question.q)).size, 15);
  assert.equal(nextSeenQuestionIds.size, 15);
});

test('repeated quiz runs never duplicate a question within one round', () => {
  let seen = new Set();

  for (let run = 0; run < 100; run += 1) {
    const { round, nextSeenQuestionIds } = createRound(questionBank, seen);
    assert.equal(new Set(round.map(question => question.q)).size, 15);
    seen = nextSeenQuestionIds;
  }
});

test('every question in the markdown master bank reaches the quiz engine', () => {
  assert.equal(masterQuestions.length, 900, 'the master bank must contain all 900 questions');

  const banked = new Set(questionBank.map(question => normalize(question.q)));
  const missing = masterQuestions.filter(text => !banked.has(normalize(text)));

  assert.deepEqual(missing, []);
});

test('every question has at least one answer that fits the answer box', () => {
  const unanswerable = questionBank.filter(question =>
    !question.a.some(answer => normalize(answer).length <= answerBoxLength));

  assert.deepEqual(unanswerable.map(question => question.q.slice(0, 80)), []);
});

test('multi-part answers contain no junk fragments from naive splitting', () => {
  const isJunk = answer => /^and\s/i.test(answer)
    || (/\)/.test(answer) && !/\(/.test(answer))
    || /^(?:19|20)\d\d\)$/.test(answer);

  const junk = questionBank.flatMap(question =>
    (question.parts || []).flatMap(part =>
      (part.answers || []).map(answer => ({ question: question.q.slice(0, 70), label: part.label, answer }))
    )
  ).filter(entry => isJunk(entry.answer));

  assert.deepEqual(junk, []);
});

test('no two questions share the same text, so the seen pool keys stay unique', () => {
  const texts = questionBank.map(question => normalize(question.q));
  const duplicates = texts.filter((text, index) => texts.indexOf(text) !== index);

  assert.deepEqual(duplicates, []);
});

test('multi-part questions expose one labelled answer set per input', () => {
  const withParts = questionBank.filter(question => Array.isArray(question.parts) && question.parts.length);

  assert.ok(withParts.length >= 2, 'at least some questions should have per-part answers');
  for (const question of withParts) {
    assert.ok(question.parts.length >= 2);
    for (const part of question.parts) {
      assert.equal(typeof part.label, 'string');
      assert.ok(part.label.length > 0);
      assert.ok(Array.isArray(part.answers) && part.answers.length > 0);
    }
  }

  const largest = withParts.reduce((a, b) => (b.parts.length > a.parts.length ? b : a));
  assert.ok(largest.parts.length >= 4, 'some question should ask for four or more parts');
  for (const part of largest.parts) {
    assert.ok(part.answers.some(answer => normalize(answer).length <= 60));
  }
});
