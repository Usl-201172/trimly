import { initializeApp, getApps, FirebaseApp } from "firebase/app";
import { getAuth, Auth, initializeAuth } from "firebase/auth";
import { getFirestore, Firestore } from "firebase/firestore";
import { getStorage, FirebaseStorage } from "firebase/storage";

// TODO: החלף בערכים האמיתיים מ-Firebase Console > Project Settings > General > Your apps
// אם אין לך עדיין פרויקט, צור אחד ב https://console.firebase.google.com
// ושים את הקונפיג ב-expo env או ישירות כאן ל-MVP
export const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY || "AIzaSyDUMMY-trimly-mvp",
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN || "trimly-mvp.firebaseapp.com",
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID || "trimly-mvp",
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET || "trimly-mvp.appspot.com",
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "000000000000",
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID || "1:000000000000:web:dummy",
};

let app: FirebaseApp;
let auth: Auth;
let db: Firestore;
let storage: FirebaseStorage;
let isFirebaseConfigured = false;

try {
  if (firebaseConfig.apiKey.includes("DUMMY")) {
    console.warn("[Firebase] משתמש בקונפיג דמה - שים קונפיג אמיתי ב-.env או ב-lib/firebase.ts");
  } else {
    isFirebaseConfigured = true;
  }

  if (getApps().length === 0) {
    app = initializeApp(firebaseConfig);
  } else {
    app = getApps()[0]!;
  }

  // auth עם persistence מתאים ל-React Native - ב-MVP נשתמש ב-getAuth הרגיל
  // אם תרצה persistence מלא, התקן @react-native-async-storage/async-storage ו-expo-secure-store
  auth = getAuth(app);
  db = getFirestore(app);
  storage = getStorage(app);
} catch (e) {
  console.error("[Firebase] שגיאת אתחול:", e);
  // fallback למוק - לא קורס
  // @ts-ignore
  auth = null;
  // @ts-ignore
  db = null;
  // @ts-ignore
  storage = null;
}

export { app, auth, db, storage, isFirebaseConfigured };
