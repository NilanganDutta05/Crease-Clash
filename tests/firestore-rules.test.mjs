// Exercises firestore.rules against the local emulator, using the same writes
// multiplayer.js performs: create a room, join it, start the match, answer,
// then play again for the next innings.
//
//   npm i --no-save firebase
//   npx firebase-tools emulators:start --only auth,firestore --project demo-deepplay
//   node --test tests/firestore-rules.test.mjs
//
// The suite skips itself when the emulators are not running.
import test, { after } from 'node:test';
import assert from 'node:assert/strict';

const AUTH_URL = 'http://127.0.0.1:9099';
const FIRESTORE_HOST = '127.0.0.1';
const FIRESTORE_PORT = 8080;
const PROJECT = 'demo-deepplay';

const emulatorsUp = await fetch(`http://${FIRESTORE_HOST}:${FIRESTORE_PORT}/`, { method: 'GET' })
  .then(res => res.ok || res.status === 404)
  .catch(() => false);

if (!emulatorsUp) {
  test('firestore rules (emulators not running)', t => {
    t.skip('start the auth and firestore emulators first');
  });
} else {
  const { initializeApp } = await import('firebase/app');
  const { initializeAuth, inMemoryPersistence, signInAnonymously, connectAuthEmulator } = await import('firebase/auth');
  const {
    getFirestore, connectFirestoreEmulator, doc, setDoc, updateDoc, runTransaction, getDoc, terminate
  } = await import('firebase/firestore');

  function makeClient(label) {
    const app = initializeApp({ apiKey: 'demo-api', projectId: PROJECT }, label);
    const auth = initializeAuth(app, { persistence: inMemoryPersistence });
    connectAuthEmulator(auth, AUTH_URL, { disableWarnings: true });
    const db = getFirestore(app);
    connectFirestoreEmulator(db, FIRESTORE_HOST, FIRESTORE_PORT);
    return { auth, db };
  }

  const host = makeClient('host');
  const joiner = makeClient('joiner');

  after(async () => {
    await terminate(host.db).catch(() => {});
    await terminate(joiner.db).catch(() => {});
  });

  const sampleQuestions = Array.from({ length: 15 }, (_, index) => ({
    cat: 'IPL TOURNAMENT TRIVIA',
    q: `Question ${index + 1}?`,
    a: ['virat kohli'],
    fact: 'Virat Kohli.',
    why: 'Because.',
    factCheck: ''
  }));

  async function signIn(client) {
    const credential = await signInAnonymously(client.auth);
    return credential.user.uid;
  }

  let hostUid;
  let joinerUid;
  let roomRef;
  let joinerPlayerRef;

  test('a host can start the match once two players have joined', async () => {
    hostUid = await signIn(host);
    roomRef = doc(host.db, 'rooms', `RULE${Date.now().toString(36).toUpperCase()}`);

    await setDoc(roomRef, {
      host: hostUid,
      playerIds: [hostUid],
      status: 'waiting',
      questions: [],
      roundNumber: 0,
      createdAt: null
    });
    await setDoc(doc(host.db, 'rooms', roomRef.id, 'players', hostUid), {
      name: 'HOST', score: 0, index: 0, finished: false
    });

    joinerUid = await signIn(joiner);
    const joinerRoomRef = doc(joiner.db, 'rooms', roomRef.id);
    await runTransaction(joiner.db, async tx => {
      const room = (await tx.get(joinerRoomRef)).data();
      tx.update(joinerRoomRef, { playerIds: [...room.playerIds, joinerUid] });
    });
    joinerPlayerRef = doc(joiner.db, 'rooms', roomRef.id, 'players', joinerUid);
    await setDoc(joinerPlayerRef, { name: 'JOINER', score: 0, index: 0, finished: false });

    await updateDoc(roomRef, { status: 'playing', questions: sampleQuestions, roundNumber: 1 });

    const started = await getDoc(roomRef);
    assert.equal(started.data().status, 'playing');
    assert.equal(started.data().roundNumber, 1);
    assert.equal(started.data().questions.length, 15);
  });

  test('a player can answer and advance exactly one question', async () => {
    await updateDoc(joinerPlayerRef, { index: 1, score: 1, finished: false });
    const advanced = await getDoc(joinerPlayerRef);
    assert.equal(advanced.data().index, 1);
    assert.equal(advanced.data().score, 1);
  });

  test('a player cannot wipe their own match halfway through', async () => {
    await assert.rejects(
      () => updateDoc(joinerPlayerRef, { score: 0, index: 0, finished: false }),
      /permission/i
    );
  });

  test('nobody can reset a player who has not finished the innings', async () => {
    const hostPlayerRef = doc(host.db, 'rooms', roomRef.id, 'players', hostUid);
    await assert.rejects(
      () => updateDoc(hostPlayerRef, { score: 0, index: 0, finished: false }),
      /permission/i
    );
  });

  test('a forged score is rejected', async () => {
    await assert.rejects(
      () => updateDoc(joinerPlayerRef, { index: 2, score: 5, finished: false }),
      /permission/i
    );
  });

  test('a player can finish all fifteen questions', async () => {
    for (let index = 1; index < 15; index += 1) {
      const finished = index === 14;
      await updateDoc(joinerPlayerRef, {
        index: index + 1,
        score: index + 1,
        finished
      });
    }
    const done = await getDoc(joinerPlayerRef);
    assert.equal(done.data().index, 15);
    assert.equal(done.data().finished, true);
  });

  test('the host can start the next innings after play again', async () => {
    await updateDoc(roomRef, { status: 'playing', questions: sampleQuestions, roundNumber: 2 });
    const next = await getDoc(roomRef);
    assert.equal(next.data().roundNumber, 2);
  });

  test('the host can reset a finished player for the next innings', async () => {
    // playAgain runs as one batch from the host's client, so the host writes
    // every player document.
    const hostViewOfJoiner = doc(host.db, 'rooms', roomRef.id, 'players', joinerUid);
    await updateDoc(hostViewOfJoiner, { score: 0, index: 0, finished: false });
    const reset = await getDoc(joinerPlayerRef);
    assert.equal(reset.data().index, 0);
    assert.equal(reset.data().score, 0);
    assert.equal(reset.data().finished, false);
  });

  test('the round number cannot be moved backwards', async () => {
    await assert.rejects(
      () => updateDoc(roomRef, { status: 'playing', questions: sampleQuestions, roundNumber: 1 }),
      /permission/i
    );
  });
}
