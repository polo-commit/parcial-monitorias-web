import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAMVc6qZJ4euokenKNxj_ELHJlryctxekQ",
  authDomain: "test2026-ii-g2.firebaseapp.com",
  projectId: "test2026-ii-g2",
  storageBucket: "test2026-ii-g2.firebasestorage.app",
  messagingSenderId: "319747356485",
  appId: "1:319747356485:web:cd7e43f4fbe3aaf0c8f02c",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
