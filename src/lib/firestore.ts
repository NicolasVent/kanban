import { getFirestore, collection, addDoc, getDocs, query, where, doc, getDoc } from "firebase/firestore";
import { app } from "./firebase";

export const db = getFirestore(app);

// Criar novo quadro
export async function createBoard(title: string, ownerId: string) {
  return await addDoc(collection(db, "boards"), {
    title,
    ownerId,
    createdAt: new Date(),
  });
}

// Buscar quadros de um usuário
export async function getUserBoards(ownerId: string) {
  const q = query(collection(db, "boards"), where("ownerId", "==", ownerId));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

// Buscar quadro pelo ID
export async function getBoardById(boardId: string) {
  const ref = doc(db, "boards", boardId);
  const snapshot = await getDoc(ref);
  if (!snapshot.exists()) return null;
  return { id: snapshot.id, ...snapshot.data() };
}
