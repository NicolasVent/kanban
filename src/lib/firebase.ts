// src/lib/firebase.ts

// Importações principais do Firebase
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// 🔐 Substitua pelos dados do seu projeto Firebase:
const firebaseConfig = {
  apiKey: "AIzaSyDeqMVNp2dmVj9oaGRFWOEvZ7RwZsBIoDY",
  authDomain: "kanban-portfolio-f2e0d.firebaseapp.com",
  projectId: "kanban-portfolio-f2e0d",
  storageBucket: "kanban-portfolio-f2e0d.firebasestorage.app",
  messagingSenderId: "234063481336",
  appId: "1:234063481336:web:0749b02cbcd3a50e52ee0d",
};

// Inicializa o app Firebase
const app = initializeApp(firebaseConfig);

// 🔁 Exports obrigatórios
export const auth = getAuth(app);
export const db = getFirestore(app);
export { app };