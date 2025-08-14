// src/firebaseConfig.ts
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDeqMVNp2dmVj9oaGRFWOEvZ7RwZsBIoDY",
  authDomain: "kanban-portfolio-f2e0d.firebaseapp.com",
  projectId: "kanban-portfolio-f2e0d",
  storageBucket: "kanban-portfolio-f2e0d.firebasestorage.app",
  messagingSenderId: "234063481336",
  appId: "1:234063481336:web:0749b02cbcd3a50e52ee0d"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
