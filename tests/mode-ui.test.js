import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const client = readFileSync(new URL('../multiplayer.js', import.meta.url), 'utf8');
const rules = readFileSync(new URL('../firestore.rules', import.meta.url), 'utf8');

test('lobby offers classic and FCFS mode buttons plus mode displays', () => {
  assert.match(html, /id="modeClassic"/);
  assert.match(html, /id="modeFcfs"/);
  assert.match(html, /id="modeHint"/);
  assert.match(html, /id="multiModeDisplay"/);
  assert.match(html, /id="multiMatchMode"/);
  assert.match(client, /\$\('modeFcfs'\)\?\.addEventListener/);
});

test('room creation persists the selected mode and FCFS question index', () => {
  assert.match(client, /mode: selectedMode/);
  assert.match(client, /room\.questionIndex = 0/);
  assert.match(client, /updateDoc\(doc\(db, 'rooms', roomId\), \{ questionIndex: 0 \}\)/);
});

test('FCFS submissions use the rules-approved shape', () => {
  assert.match(client, /playerId: uid, order: serverTimestamp\(\), correct, starred/);
  assert.match(rules, /hasOnly\(\['playerId', 'order', 'correct', 'starred'\]\)/);
});

test('join rule is not self-contradictory', () => {
  assert.doesNotMatch(
    rules,
    /request\.auth\.uid in request\.resource\.data\.playerIds\s*&&\s*!\(request\.auth\.uid in request\.resource\.data\.playerIds\)/
  );
});
