// Firebase SDK configuration setup
// Gracefully falls back to mock environment if credentials are not configured

import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "mock-api-key",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "mock-project.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "mock-project",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "mock-project.appspot.com",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "000000000000",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:000000000000:web:0000000000000000"
};

// Check if credentials are placeholders or empty
const isMockConfig = 
  !import.meta.env.VITE_FIREBASE_API_KEY || 
  import.meta.env.VITE_FIREBASE_API_KEY === "mock-api-key" ||
  import.meta.env.VITE_USE_FIREBASE_MOCK === 'true';

let app = null;
let auth = null;
let db = null;
let storage = null;

if (!isMockConfig) {
  try {
    if (getApps().length === 0) {
      app = initializeApp(firebaseConfig);
    } else {
      app = getApps()[0];
    }
    auth = getAuth(app);
    db = getFirestore(app);
    storage = getStorage(app);
    console.log("Firebase initialized successfully in Production mode.");
  } catch (error) {
    console.warn("Firebase initialization failed, falling back to Local Mock mode:", error.message);
  }
} else {
  console.log("App running in Simulated Local/Mock environment mode.");
}

export { app, auth, db, storage, isMockConfig };
