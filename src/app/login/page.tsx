'use client';

import { useAuth } from '@/contexts/AuthContext';
import { FcGoogle } from 'react-icons/fc';

export default function LoginPage() {
  const { loginWithGoogle } = useAuth();

  return (
    <main className="flex items-center justify-center h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-md text-center w-80">
        <h1 className="text-2xl font-bold mb-4">Kanban Task</h1>
        <button
          onClick={loginWithGoogle}
          className="flex items-center justify-center gap-2 bg-white border border-gray-300 p-2 rounded-lg shadow hover:bg-gray-50 w-full"
        >
          <FcGoogle className="text-xl" />
          Entrar com Google
        </button>
      </div>
    </main>
  );
}
