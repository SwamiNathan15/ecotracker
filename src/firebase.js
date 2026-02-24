import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";


// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDR8l2nPNnbCK6UbgLUd9OjLvLHwihkTz0",
  authDomain: "eco-tracker-c2ec5.firebaseapp.com",
  projectId: "eco-tracker-c2ec5",
  storageBucket: "eco-tracker-c2ec5.firebasestorage.app",
  messagingSenderId: "272646855894",
  appId: "1:272646855894:web:d8a7a702782335e91e3d77",
  measurementId: "G-J5K7YTR14W"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
