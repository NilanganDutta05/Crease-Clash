import { initializeApp } from 'https://www.gstatic.com/firebasejs/12.19.0/firebase-app.js';
import { getAuth, signInAnonymously } from 'https://www.gstatic.com/firebasejs/12.19.0/firebase-auth.js';
import { getFirestore, collection, doc, getDoc, onSnapshot, runTransaction, serverTimestamp, setDoc, updateDoc, writeBatch } from 'https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js';
import { checkAnswer } from './answer-match.js';
import { playCue, isSoundOn, startTheme, stopTheme, stopAllThemes } from './sound.js';
let firebaseConfig = {
  apiKey: "PASTE_YOUR_API_KEY_HERE",
  authDomain: "PASTE_YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "PASTE_YOUR_PROJECT_ID",
  appId: "PASTE_YOUR_APP_ID"
};

try {
  const mod = await import('./firebase-config.js');
  if (mod?.firebaseConfig) firebaseConfig = mod.firebaseConfig;
} catch {
  try {
    const ex = await import('./firebase-config.example.js');
    if (ex?.firebaseConfig) firebaseConfig = ex.firebaseConfig;
  } catch {}
}

const $ = id => document.getElementById(id);
const configReady = Boolean(
  firebaseConfig.apiKey &&
  firebaseConfig.projectId &&
  firebaseConfig.appId &&
  !firebaseConfig.apiKey.includes('PASTE_') &&
  !firebaseConfig.apiKey.includes('HASHED') &&
  !firebaseConfig.projectId.includes('PASTE_')
);
let auth, db, uid, roomId, myPlayer, roomData, playerData = [], unsubRoom, unsubPlayers, waitingForAdvance = false, multiInputsKey = '', advanceTimer = null, currentRoundNumber = 0, studyRenderedForRound = 0, multiRoundHistory = [], finishCued = false;

function resetLocalRoundUI() {
  if (advanceTimer) {
    clearTimeout(advanceTimer);
    advanceTimer = null;
  }
  waitingForAdvance = false;
  multiInputsKey = '';
  multiRoundHistory = [];
  finishCued = false;
  studyRenderedForRound = 0;
  $('multiAnswer').value = '';
  $('multiExtraAnswers')?.replaceChildren();
  $('multiFeedback').textContent = '';
  $('multiFeedback').className = 'feedback';
  $('multiFinal').classList.add('hidden');
  $('multiPostActions').classList.add('hidden');
  $('multiPlayAgain').classList.add('hidden');
  $('multiPlayAgainHint').classList.add('hidden');
  $('multiStudyReviewSection').classList.add('hidden');
  $('multiStudyReviewSection').replaceChildren();
}

function buildMultiAnswerInputs(item, key) {
  const extra = $('multiExtraAnswers');
  if (!extra || key === multiInputsKey) return;
  multiInputsKey = key;
  extra.replaceChildren();

  const parts = Array.isArray(item.parts) ? item.parts : [];
  $('multiAnswer').placeholder = window.getAnswerPlaceholder ? window.getAnswerPlaceholder(item, 0) : (parts.length ? (parts[0].label || 'ANSWER 1') : 'TYPE IT HERE…');
  const prompt = document.querySelector('#multi .answer-prompt');
  if (prompt) prompt.textContent = (parts.length || window.isMultiAnswerSingleBox?.(item)) ? 'YOUR ANSWERS' : 'YOUR ANSWER';

  for (let i = 1; i < parts.length; i += 1) {
    const input = document.createElement('input');
    input.type = 'text';
    input.autocomplete = 'off';
    input.spellcheck = false;
    input.maxLength = 120;
    input.placeholder = window.getAnswerPlaceholder ? window.getAnswerPlaceholder(item, i) : (parts[i].label || `ANSWER ${i + 1}`);
    input.setAttribute('aria-label', parts[i].label || `ANSWER ${i + 1}`);
    extra.appendChild(input);
  }
}

function multiAnswerValues() {
  const values = [$('multiAnswer').value];
  const extra = $('multiExtraAnswers');
  if (extra) {
    values.push(...[...extra.querySelectorAll('input')].map(input => input.value));
  }
  return values;
}

const roundQuestions = () => {
  const round = window.makeFootballRound?.();
  return Array.isArray(round) ? round : [];
};
function section(id, visible) { $(id).classList.toggle('hidden', !visible); }
function showMultiPanel() {
  ['intro','quiz','results','multi'].forEach(id => $(id).classList.toggle('hidden', id !== 'multi'));
  section('multiLobby', true); section('multiWaiting', false); section('multiMatch', false);
}
function lobbyMessage(message, error = false) { $('lobbyMessage').textContent = message; $('lobbyMessage').classList.toggle('error', error); }
function playerName() { return $('playerName').value.trim().replace(/[<>]/g, '').slice(0, 18) || 'CRICKET FAN'; }
async function connect() {
  if (!configReady) throw new Error('Add your Firebase project values to firebase-config.js, then enable Anonymous sign-in and create a Firestore database. See README for steps.');
  if (!auth) {
    const app = initializeApp(firebaseConfig);
    auth = getAuth(app); db = getFirestore(app);
  }
  const credential = await signInAnonymously(auth);
  uid = credential.user.uid;
}
function clearListeners() { if (unsubRoom) unsubRoom(); if (unsubPlayers) unsubPlayers(); unsubRoom = unsubPlayers = undefined; }

// Persist room membership so a page reload does NOT kick you out of the room.
const ROOM_KEY = 'deepplay.room';
function saveRoom(id) { try { sessionStorage.setItem(ROOM_KEY, id); } catch {} try { localStorage.setItem(ROOM_KEY, id); } catch {} }
function clearRoom() { try { sessionStorage.removeItem(ROOM_KEY); } catch {} try { localStorage.removeItem(ROOM_KEY); } catch {} }
function savedRoom() { try { return sessionStorage.getItem(ROOM_KEY) || localStorage.getItem(ROOM_KEY); } catch { return null; } }

async function restoreRoom() {
  const saved = savedRoom();
  if (!saved) return;
  try {
    await connect();
    const roomRef = doc(db, 'rooms', saved);
    const snap = await getDoc(roomRef);
    if (!snap.exists()) { clearRoom(); roomId = undefined; return; }
    roomId = saved;
    const room = snap.data();
    // still a member? re-attach if our player doc is missing and we can rejoin while waiting
    const playerRef = doc(db, 'rooms', saved, 'players', uid);
    if (!(await getDoc(playerRef)).exists()) {
      if (room.status === 'waiting' && (room.playerIds || []).length < 8) {
        try {
          await runTransaction(db, async tx => {
            const r = await tx.get(roomRef);
            if (!r.exists()) return;
            const d = r.data();
            if (d.status === 'waiting' && !(d.playerIds || []).includes(uid) && (d.playerIds || []).length < 8) {
              tx.update(roomRef, { playerIds: [...(d.playerIds || []), uid] });
            }
          });
          const nm = saved;
          if (!(await getDoc(playerRef)).exists()) await setDoc(playerRef, { name: 'CRICKET FAN', score: 0, index: 0, finished: false });
          void nm;
        } catch {}
      } else { clearRoom(); roomId = undefined; return; }
    }
    currentRoundNumber = room.roundNumber || 0;
    resetLocalRoundUI();
    myPlayer = { id: uid, name: 'CRICKET FAN', score: 0, index: 0, finished: false };
    listenToRoom();
    // reveal the multi panel back to the room
    section('intro', false); section('quiz', false); section('results', false); section('multi', true);
    if (room.status === 'waiting') { section('multiLobby', false); section('multiWaiting', true); section('multiMatch', false); $('roomCodeDisplay').textContent = roomId; }
    else { section('multiLobby', false); section('multiWaiting', false); section('multiMatch', true); }
    $('multiBack').dataset.restore = '1';
  } catch { /* stay out; user can rejoin manually */ }
}
function listenToRoom() {
  clearListeners();
  unsubRoom = onSnapshot(doc(db, 'rooms', roomId), snap => {
    if (!snap.exists()) { lobbyMessage('This room has expired or was removed.', true); return; }
    roomData = snap.data();
    const incomingRound = roomData.roundNumber || 1;
    if (roomData.status === 'playing' && incomingRound !== currentRoundNumber) {
      currentRoundNumber = incomingRound;
      resetLocalRoundUI();
    }
    if (roomData.status === 'playing' && Array.isArray(roomData.questions)) window.rememberFootballQuestions?.(roomData.questions);
    if (roomData.status === 'waiting') { section('multiLobby', false); section('multiWaiting', true); section('multiMatch', false); $('roomCodeDisplay').textContent = roomId; }
    else if (roomData.status === 'playing' || roomData.status === 'finished') { section('multiLobby', false); section('multiWaiting', false); section('multiMatch', true); }
    refreshMultiplayer();
  }, error => lobbyMessage(error.message, true));
  unsubPlayers = onSnapshot(collection(db, 'rooms', roomId, 'players'), snap => {
    playerData = snap.docs.map(item => ({ id: item.id, ...item.data() }));
    const count = playerData.length;
    $('waitingPlayers').textContent = `${count}/8 PLAYERS · ${count < 2 ? 'NEED 2 TO TOSS COIN' : 'WAITING FOR PLAYERS OR HOST TO START'}`;
    $('beginMatch').classList.toggle('hidden', !(roomData?.host === uid && count >= 2 && count <= 8 && roomData.status === 'waiting'));
    refreshMultiplayer();
  }, error => lobbyMessage(error.message, true));
}
function refreshMultiplayer() {
  if (!roomData || !myPlayer) return;
  const me = playerData.find(p => p.id === uid);
  if (me) myPlayer = me;
  if (!me) return;
  const standings = [...playerData].sort((a, b) => (b.score || 0) - (a.score || 0) || a.name.localeCompare(b.name));
  const list = $('multiStandings');
  list.replaceChildren();
  standings.forEach((player, index) => {
    const row = document.createElement('div'); row.className = `standing-row${player.id === uid ? ' is-you' : ''}`;
    const rank = document.createElement('span'); rank.textContent = String(index + 1).padStart(2, '0');
    const name = document.createElement('span'); name.textContent = player.id === uid ? `${player.name} (YOU)` : player.name;
    const points = document.createElement('strong'); points.textContent = String(player.score || 0);
    row.append(rank, name, points); list.append(row);
  });
  const allFinished = playerData.length >= 2 && playerData.every(player => player.finished);
  const unfinished = playerData.filter(player => !player.finished).length;
  $('opponentStatus').textContent = allFinished ? 'MATCH CONCLUDED · FINAL STANDINGS ABOVE' : `${unfinished} PLAYER${unfinished === 1 ? '' : 'S'} STILL PLAYING`;
  if (roomData.status === 'waiting' || waitingForAdvance) return;
  if (allFinished) {
    if (!finishCued) {
      playCue('finish');
      stopTheme('quiz');
      startTheme('results');
      finishCued = true;
    }
    $('multiCategory').textContent = 'INNINGS COMPLETE';
    $('multiQuestion').textContent = 'THE INNINGS CONCLUDES.';
    $('multiAnswer').value = '';
    $('multiExtraAnswers')?.replaceChildren();
    multiInputsKey = '';
    $('multiAnswer').disabled = true; $('multiSubmit').disabled = true;
    $('multiCounter').textContent = 'MATCH OVER';
    $('opponentStatus').textContent = 'FINAL STANDINGS ABOVE';
    $('multiFinal').classList.remove('hidden');
    const bestScore = Math.max(...playerData.map(player => player.score || 0));
    const leaders = playerData.filter(player => (player.score || 0) === bestScore);
    $('multiFinal').textContent = (me.score || 0) < bestScore ? 'THEY TAKE THE MATCH.' : leaders.length > 1 ? 'IT’S A TIE AT THE TOP.' : 'YOU WIN. CHAMPIONSHIP CLASS.';
    $('multiPostActions').classList.remove('hidden');
    const isHost = roomData.host === uid;
    $('multiPlayAgain').classList.toggle('hidden', !isHost);
    $('multiPlayAgain').disabled = false;
    $('multiPlayAgainHint').classList.toggle('hidden', isHost);
    const roundKey = roomData.roundNumber || 1;
    if (studyRenderedForRound !== roundKey && multiRoundHistory.length) {
      studyRenderedForRound = roundKey;
      $('multiStudyReviewSection').classList.remove('hidden');
      window.renderStudyMode?.($('multiStudyReviewSection'), multiRoundHistory);
    }
    return;
  }
  $('multiFinal').classList.add('hidden');
  $('multiPostActions').classList.add('hidden');
  $('multiStudyReviewSection').classList.add('hidden');
  if (me.finished) {
    $('multiQuestion').textContent = 'YOUR INNINGS IS COMPLETE.';
    $('multiAnswer').value = '';
    $('multiExtraAnswers')?.replaceChildren();
    multiInputsKey = '';
    $('multiAnswer').disabled = true; $('multiSubmit').disabled = true;
    $('multiCounter').textContent = '15 / 15'; $('opponentStatus').textContent = `WAITING FOR ${unfinished} PLAYER${unfinished === 1 ? '' : 'S'} TO FINISH`;
    return;
  }
  if (!Array.isArray(roomData.questions)) return;
  const item = roomData.questions[me.index];
  if (!item) return;
  $('multiCategory').textContent = item.cat; $('multiCounter').textContent = `${String(me.index + 1).padStart(2, '0')} / 15`;
  $('multiQuestion').textContent = item.q;
  buildMultiAnswerInputs(item, `${roomId}:${me.index}`);
  $('multiAnswer').disabled = waitingForAdvance; $('multiSubmit').disabled = waitingForAdvance;
  document.querySelectorAll('#multiExtraAnswers input').forEach(input => { input.disabled = waitingForAdvance; });
  $('opponentStatus').textContent = `${playerData.filter(player => player.finished).length}/${playerData.length} PLAYERS FINISHED`;
}
async function createRoom() {
  try {
    $('createRoom').disabled = $('joinRoom').disabled = true; lobbyMessage('Connecting to the match centre…'); await connect();
    let code, ref, occupied = true;
    while (occupied) { code = Array.from(crypto.getRandomValues(new Uint8Array(5)), n => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[n % 32]).join(''); ref = doc(db, 'rooms', code); occupied = (await getDoc(ref)).exists(); }
    const name = playerName();
    await setDoc(ref, { host: uid, playerIds: [uid], status: 'waiting', questions: [], roundNumber: 0, createdAt: serverTimestamp() });
    await setDoc(doc(db, 'rooms', code, 'players', uid), { name, score: 0, index: 0, finished: false });
    currentRoundNumber = 0; resetLocalRoundUI();
    roomId = code; myPlayer = { id: uid, name, score: 0, index: 0, finished: false }; $('roomCodeDisplay').textContent = code;
    saveRoom(code); section('multiLobby', false); section('multiWaiting', true); listenToRoom();
  } catch (error) { lobbyMessage(error.message, true); }
  finally { $('createRoom').disabled = $('joinRoom').disabled = false; }
}
async function joinRoom() {
  try {
    $('createRoom').disabled = $('joinRoom').disabled = true; lobbyMessage('Joining the room…'); await connect();
    const code = $('roomCode').value.trim().toUpperCase();
    if (!/^[A-HJ-NP-Z2-9]{5}$/.test(code)) throw new Error('Enter the five-character room code.');
    const roomRef = doc(db, 'rooms', code); let joined = false;
    await runTransaction(db, async tx => {
      const snap = await tx.get(roomRef);
      if (!snap.exists()) throw new Error('Room not found. Check the code and try again.');
      const room = snap.data();
      if (room.status !== 'waiting') throw new Error('This match has already kicked off.');
      if (room.playerIds.includes(uid)) { joined = true; return; }
      if (room.playerIds.length >= 8) throw new Error('This room is full (8 players maximum).');
      tx.update(roomRef, { playerIds: [...room.playerIds, uid] }); joined = true;
    });
    const name = playerName();
    if (!await getDoc(doc(db, 'rooms', code, 'players', uid)).then(s => s.exists())) await setDoc(doc(db, 'rooms', code, 'players', uid), { name, score: 0, index: 0, finished: false });
    currentRoundNumber = 0; resetLocalRoundUI();
    roomId = code; myPlayer = { id: uid, name, score: 0, index: 0, finished: false }; $('roomCodeDisplay').textContent = code;
    saveRoom(code); section('multiLobby', false); section('multiWaiting', true); listenToRoom();
  } catch (error) { lobbyMessage(error.message, true); }
  finally { $('createRoom').disabled = $('joinRoom').disabled = false; }
}
async function kickOff() {
  try {
    if (playerData.length < 2 || playerData.length > 8 || roomData?.host !== uid) return;
    await window.questionBankReady;
    const questions = roundQuestions();
    if (questions.length !== 15) throw new Error('Could not build a full round of 15 questions. Reload the page and try again.');
    await updateDoc(doc(db, 'rooms', roomId), { status: 'playing', questions, roundNumber: 1 });
    playCue('start');
    startTheme('quiz');
  } catch (error) { lobbyMessage(error.message, true); }
}
async function playAgain() {
  try {
    if (roomData?.host !== uid || playerData.length < 2 || !roomId) return;
    $('multiPlayAgain').disabled = true;
    await window.questionBankReady;
    const questions = roundQuestions();
    if (questions.length !== 15) throw new Error('Could not build a full round of 15 questions. Reload the page and try again.');
    const batch = writeBatch(db);
    playerData.forEach(player => {
      batch.update(doc(db, 'rooms', roomId, 'players', player.id), { score: 0, index: 0, finished: false });
    });
    batch.update(doc(db, 'rooms', roomId), {
      status: 'playing',
      questions,
      roundNumber: (roomData.roundNumber || 1) + 1
    });
    await batch.commit();
    playCue('start');
    startTheme('quiz');
  } catch (error) {
    $('multiFeedback').textContent = `Could not start next innings: ${error.message}`;
    $('multiFeedback').className = 'feedback wrong';
    $('multiPlayAgain').disabled = false;
  }
}
async function submitAnswer() {
  if (waitingForAdvance || !myPlayer || !roomData) return;
  if (!Array.isArray(roomData.questions)) return;
  const item = roomData.questions[myPlayer.index]; if (!item) return;
  const values = multiAnswerValues();
  if (!values.some(value => value.trim())) {
    $('multiFeedback').textContent = 'Enter an answer first.';
    $('multiFeedback').className = 'feedback wrong';
    $('multiAnswer').focus();
    return;
  }
  if (values.some(value => !value.trim())) {
    $('multiFeedback').textContent = 'Enter an answer for every part.';
    $('multiFeedback').className = 'feedback wrong';
    return;
  }
  const { correct, results } = checkAnswer(values, item);
  playCue(correct ? 'correct' : 'wrong');
  waitingForAdvance = true;
  multiRoundHistory.push({
    item,
    userAnswer: values.join(' / '),
    isCorrect: correct
  });
  const fact = typeof item.fact === 'string' ? item.fact : '';
  const partSummary = Array.isArray(item.parts) && item.parts.length
    ? ' ' + item.parts.map((part, i) => `${part.label.toUpperCase()} ${results[i] ? '✓' : '✗'}`).join(' · ')
    : '';
  $('multiFeedback').textContent = correct ? `ON THE MONEY. ${fact}${partSummary}` : `NOT QUITE. ${fact}${partSummary}`;
  $('multiFeedback').className = `feedback ${correct ? 'correct' : 'wrong'}`;
  $('multiAnswer').disabled = $('multiSubmit').disabled = true;
  document.querySelectorAll('#multiExtraAnswers input').forEach(input => { input.disabled = true; });
  try {
    const ref = doc(db, 'rooms', roomId, 'players', uid); const next = myPlayer.index + 1;
    await runTransaction(db, async tx => {
      const snap = await tx.get(ref); const latest = snap.data();
      if (!latest || latest.index !== myPlayer.index || latest.finished) return;
      tx.update(ref, { index: next, score: (latest.score || 0) + (correct ? 1 : 0), finished: next >= 15 });
    });
  } catch (error) { $('multiFeedback').textContent = `Could not save answer: ${error.message}`; $('multiFeedback').className = 'feedback wrong'; }
  advanceTimer = setTimeout(() => {
    advanceTimer = null;
    waitingForAdvance = false;
    $('multiAnswer').value = '';
    document.querySelectorAll('#multiExtraAnswers input').forEach(input => { input.value = ''; });
    $('multiFeedback').textContent = '';
    $('multiFeedback').className = 'feedback';
    refreshMultiplayer();
    if (!myPlayer?.finished && roomData?.status === 'playing') $('multiAnswer').focus();
  }, correct ? 2000 : 3800);
}
$('onlineBtn').addEventListener('click', () => { showMultiPanel(); if (!configReady) lobbyMessage('Add Firebase config and follow the setup steps in README.md to enable online rooms.'); });
$('multiBack').addEventListener('click', () => { clearListeners(); resetLocalRoundUI(); stopAllThemes(); if (isSoundOn()) startTheme('landing'); showMultiPanel(); section('multi', false); section('intro', true); roomId = undefined; roomData = undefined; myPlayer = undefined; playerData = []; currentRoundNumber = 0; clearRoom(); });
$('createRoom').addEventListener('click', createRoom); $('joinRoom').addEventListener('click', joinRoom); $('beginMatch').addEventListener('click', kickOff);
$('multiPlayAgain').addEventListener('click', playAgain);
$('multiSubmit').addEventListener('click', submitAnswer); $('multiAnswer').addEventListener('keydown', event => { if (event.key === 'Enter') submitAnswer(); });
$('multiExtraAnswers')?.addEventListener('keydown', event => { if (event.key === 'Enter') submitAnswer(); });
$('copyCode').addEventListener('click', async () => { try { await navigator.clipboard.writeText(roomId); $('copyCode').textContent = 'COPIED'; setTimeout(() => $('copyCode').textContent = 'COPY CODE', 1600); } catch { $('copyCode').textContent = `CODE: ${roomId}`; } });

// Restore room membership after a page reload (do not kick the player out).
restoreRoom();
