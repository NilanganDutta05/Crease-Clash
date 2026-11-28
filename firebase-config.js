// Public Firebase web configuration. Firebase web config is public by design;
// restrict the API key to your site's domain in Google Cloud API key settings.
// On deployment .github/workflows/pages.yml can overwrite this file with the
// FIREBASE_WEB_CONFIG repository secret; for local development the gitignored
// firebase-config.local.js overrides the values below.
let config = {
  apiKey: "AIzaSyCgcYOGPvsc8DtSEbCUpXxWVkwfkIkM-ys",
  authDomain: "deep-play-cric.firebaseapp.com",
  projectId: "deep-play-cric",
  storageBucket: "deep-play-cric.firebasestorage.app",
  messagingSenderId: "441163551160",
  appId: "1:441163551160:web:24174576127e58cd88bf4d",
  measurementId: "G-JJ4E0C8RLE"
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
