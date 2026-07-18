// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "cortexai-ddf2b.firebaseapp.com",
  projectId: "cortexai-ddf2b",
  storageBucket: "cortexai-ddf2b.firebasestorage.app",
  messagingSenderId: "840348865602",
  appId: "1:840348865602:web:e6947cf9282f38bcda89db"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

