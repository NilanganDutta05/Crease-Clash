// Public / Tracked Firebase configuration.
// This file deliberately contains a placeholder API key. The real web config
// is injected at deploy time by .github/workflows/pages.yml from the
// FIREBASE_WEB_CONFIG repository secret. For local development, put your
// config in the gitignored firebase-config.local.js; it overrides this file.
let config = {
  apiKey: "AIzaSy_HASHED_PLACEHOLDER_KEY_NOT_REAL",
  authDomain: "deep-play-cric.firebaseapp.com",
  projectId: "deep-play-cric",
  appId: "1:441163551160:web:24174576127e58cd88bf4d"
};

try {
  const local = await import('./firebase-config.local.js');
  if (local?.firebaseConfig) {
    config = local.firebaseConfig;
  }
} catch {
  // No local override (for example on GitHub Pages) - use the config above.
}

export const firebaseConfig = config;
