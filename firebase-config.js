// Public Firebase web config, committed with the site so online multiplayer
// works after deployment. Firebase web API keys are public by design; restrict
// this key to your GitHub Pages domain in Google Cloud API key settings.
let config = {
  apiKey: "AIzaSy_HASHED_PLACEHOLDER_KEY_NOT_REAL",
  authDomain: "deep-play-cric.firebaseapp.com",
  projectId: "deep-play-cric",
  appId: "1:441163551160:web:24174576127e58cd88bf4d"
};

try {
  // A local, gitignored file can override the config for development.
  const local = await import('./firebase-config.local.js');
  if (local?.firebaseConfig) {
    config = local.firebaseConfig;
  }
} catch {
  // No local override (for example on GitHub Pages) - use the config above.
}

export const firebaseConfig = config;