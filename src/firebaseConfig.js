// src/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyB2bAa7wPWkodKpWWUS3SSF0ogMUvfcOJw",
  authDomain: "mmabonus-3d9f9.firebaseapp.com",
  projectId: "mmabonus-3d9f9",
  storageBucket: "mmabonus-3d9f9.firebasestorage.app",
  messagingSenderId: "550045138683",
  appId: "1:550045138683:web:6955da3ff57f98790b3a5e",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
