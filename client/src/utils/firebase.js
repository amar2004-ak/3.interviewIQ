
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "ai-interview-agent-cf9f4.firebaseapp.com",
  projectId: "ai-interview-agent-cf9f4",
  storageBucket: "ai-interview-agent-cf9f4.firebasestorage.app",
  messagingSenderId: "755621278982",
  appId: "1:755621278982:web:45b2752aed41c190e85a87"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider()

export {auth , provider}