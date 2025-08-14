'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import KanbanBoard from '@/components/KanbanBoard';

export default function HomePage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  // Redireciona para login se não estiver autenticado
  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  // Evita piscar conteúdo durante carregamento
  if (loading || !user) return null;

  return (
    <main className="min-h-screen bg-gray-200 p-6">
      <h1 className="text-3xl font-bold mb-6">
        Olá, {user.displayName?.split(' ')[0]} 👋
      </h1>
      <KanbanBoard />
    </main>
  );
}
