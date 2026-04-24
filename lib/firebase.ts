// /lib/firebase.ts
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyDwlPYFq6my7j1lOXDuJIaJMbkYJjHzXLA",
  authDomain: "smart-campus-c10a3.firebaseapp.com",
  projectId: "smart-campus-c10a3",
  storageBucket: "smart-campus-c10a3.appspot.com",
  messagingSenderId: "1058635349144",
  appId: "1:1058635349144:web:e5955d4c7600de1bcea4ed",
  measurementId: "G-6D4L7BY4CY"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const analytics = typeof window !== "undefined" ? getAnalytics(app) : null;

export default app;
