'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useEffect, useState } from 'react';
import { createBoard, getUserBoards } from '@/lib/firestore';
import Link from 'next/link';

export default function BoardsPage() {
  const { user } = useAuth();
  const [boards, setBoards] = useState<{ id: string; title: string }[]>([]);
  const [loading, setLoading] = useState(true);
  const [newBoardTitle, setNewBoardTitle] = useState('');

  useEffect(() => {
    if (user) {
      loadBoards();
    }
  }, [user]);

  async function loadBoards() {
    if (!user) return;
    setLoading(true);
    const data = await getUserBoards(user.uid);
    setBoards(data as any);
    setLoading(false);
  }

  async function handleCreateBoard() {
    if (!newBoardTitle.trim() || !user) return;
    await createBoard(newBoardTitle, user.uid);
    setNewBoardTitle('');
    await loadBoards();
  }

  if (!user) {
    return (
      <div className="h-screen flex items-center justify-center">
        <p>Você precisa estar logado para ver seus quadros.</p>
      </div>
    );
  }

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">Meus Quadros</h1>

      <div className="flex gap-2 mb-6">
        <input
          value={newBoardTitle}
          onChange={(e) => setNewBoardTitle(e.target.value)}
          placeholder="Nome do novo quadro"
          className="border p-2 rounded w-full"
        />
        <button
          onClick={handleCreateBoard}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Criar
        </button>
      </div>

      {loading ? (
        <p>Carregando...</p>
      ) : (
        <ul className="space-y-2">
  {boards.map((board) => (
    <li key={board.id} className="p-4 border rounded shadow hover:bg-gray-50">
      <Link href={`/boards/${board.id}`}>
        {board.title}
      </Link>
    </li>
  ))}
</ul>
      )}
    </main>
  );
}
