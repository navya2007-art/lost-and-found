// ===== STEP 2: PASTE YOUR FIREBASE SETTINGS HERE =====
// Firebase console > Project settings (gear icon) > Your apps > Web app > SDK setup and configuration > Config
// Replace the six "PASTE_HERE" values with your own. Keep the word "export".
// (These settings are not secret. Your security rules protect the data.)

export const firebaseConfig = {
  apiKey: "AIzaSyAxBFG-8fqfkiN2hjbG8lrxaUAGyO5u2Fk",
  authDomain: "lost-and-found-a9d15.firebaseapp.com",
  projectId: "lost-and-found-a9d15",
  storageBucket: "lost-and-found-a9d15.firebasestorage.app",
  messagingSenderId: "117943310362",
  appId: "1:117943310362:web:23d6b3e2570051f55ed9a3"
};

// ===== STEP 6 (EXTRA): SWITCH ON AI PHOTO MATCHING =====
// Change false to true AFTER you add GEMINI_API_KEY in Vercel and redeploy.
export const AI_MATCHING = false;
