# DEEP PLAY

A no-options IPL trivia game built as a static website, with 500 curated questions covering 2008–2026: 188 tournament-trivia, 84 franchise-chronicles, 99 iconic-moment, 52 auction-and-transfer, and 77 iconic-player questions. Each 15-question round mixes all five topics. Answers are typed; accents, case and punctuation are normalized automatically, and a player's first name or surname or a franchise short name (such as `CSK`, `RCB` or `MI`) is accepted when it belongs to that question's answer. Spelling mistakes are not tolerated. Questions are remembered on each browser and will not repeat there until fewer than 15 unused questions remain. Play solo, or play a live, share-code group match with up to eight players.

## Run locally

Serve the folder over HTTP (for example, in PowerShell run `py -m http.server 8000` from the project folder, then open `http://localhost:8000`). Multiplayer uses Firebase Authentication and Cloud Firestore, so configure Firebase once before creating/joining rooms.

## Enable online multiplayer

1. Create a project in the [Firebase Console](https://console.firebase.google.com/) and register a **Web app** in Project settings.
2. In **Settings → Secrets and variables → Actions**, create a repository secret named `FIREBASE_WEB_CONFIG` whose value is the JSON object with your web app's `apiKey`, `authDomain`, `projectId`, and `appId`, for example `{"apiKey":"...","authDomain":"...","projectId":"...","appId":"..."}`. The deploy workflow writes it into `firebase-config.js`; the committed file intentionally holds only a placeholder key. For local play, put the same values in the gitignored `firebase-config.local.js`.
3. In **Authentication → Sign-in method**, enable **Anonymous** sign-in. In **Authentication → Settings → Authorized domains**, add your GitHub Pages host, such as `your-name.github.io`.
4. Create a **Cloud Firestore** database.
5. Open the Firestore **Rules** tab, paste in the contents of `firestore.rules`, and publish. **Repeat this whenever `firestore.rules` changes**: the site is static, so the rules file only takes effect once it is pasted into the console. If the published rules are older than the site, the host's *FIRST BALL* write is rejected and a joined match never starts.
6. Push the site and let the Pages workflow deploy it (see below). Open the deployed page; one player creates a room and shares the five-character code for 1–7 friends to join. The host can start once at least two players are present; rooms allow up to eight.

The Firebase web config is public by design; the tracked `firebase-config.js` keeps a placeholder key, and the real config is injected from the `FIREBASE_WEB_CONFIG` secret during deployment. Restrict the key to your site's domain in Google Cloud API key settings. The included rules require anonymous authentication, limit rooms to eight players, let the host publish a round only by moving `roundNumber` forward, allow at most one point per answered question, and limit player documents to their owner (only the host clears a score, and only after that player has finished). This is a casual trivia game: question data and scoring run in the browser, so it is not designed for prize play or cheat-proof competition. Rooms are not automatically expired; the room creator can remove an old room from Firestore if desired.

## Test the Firestore rules

`tests/firestore-rules.test.mjs` replays every write the multiplayer client makes against the local emulator: create a room, join it, start the match, answer, finish, play again, plus the abuse cases the rules must refuse (a forged score, wiping a match halfway, moving the round backwards).

```powershell
npm i
npx firebase-tools emulators:start --only auth,firestore --project demo-deepplay
# in a second terminal
npm test
```

The suite skips itself when the emulators are not running, so `npm test` stays green on its own.

## Deploy with GitHub Pages

1. Add the `FIREBASE_WEB_CONFIG` secret described above.
2. Push this repository to GitHub.
3. Open **Settings → Pages** in the repository.
4. Under **Build and deployment → Source**, choose **GitHub Actions**. The workflow at `.github/workflows/pages.yml` injects the Firebase config, uploads the site, and deploys it.

If you keep **Deploy from a branch** instead, the workflow does not run: the committed `firebase-config.js` will contain only the placeholder and online multiplayer will be disabled.

## Add questions

The source of truth is `IPL_MASTER_QUESTION_BANK.md`. Each entry needs a prose question, an `**Answer:**`, a `**Why:**`, and an `**Additional fact check:**` block; an optional `**Accepted:**` block lists the short answers a player can type (the answer box holds 60 characters). Answers written as labelled lines in the `**Answer:**` block become per-entity inputs in the game; a question scores only when every part is correct. Short keyword phrases from long answers, such as `wicket maiden` or `hat trick`, are also accepted. Prompts should hide the answer: never name the entity being asked for or state the exact answer value in the question text — use indirect clues instead. To rebuild the JavaScript bank from the markdown, run:

```powershell
python parse_questions_v3.py
python generate_js_files_v2.py
python update_app.py
python update_history.py
python update_iconic.py
npm test
```

`generate_js_files_v2.py` writes `app_bank.js` (used by the tests) plus temporary `*_new.js` files that the `update_*.py` scripts splice into `app.js`, `history-questions.js`, and `iconic-moments.js`. Question text is also accepted directly in those three JavaScript files; each entry has a `cat`, `q`, accepted `a` strings, and explanatory `fact`/`why` fields. `npm test` checks that every markdown question reaches the live bank and that every accepted answer fits the answer box.

## Sources

The quiz is an unofficial fan project. Iconic-moment questions reference official [FIFA World Cup archives](https://www.fifa.com/en/tournaments/mens/worldcup) and [UEFA competition archives](https://www.uefa.com/uefachampionsleague/history/).
