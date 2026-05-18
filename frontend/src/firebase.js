import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// These values should be provided in your .env file for security
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "YOUR_API_KEY",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "zencourt.duckdns.org",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};

let app;
let auth;

try {
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
} catch (error) {
  console.error("Firebase Initialization Error:", error);
  // Fallback to prevent complete crash
  auth = { 
    app: { options: { apiKey: 'YOUR_API_KEY' } },
    currentUser: null 
  };
}

export { auth };
