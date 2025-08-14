'use client';

import Column from './Column';

const tasksData = {
  todo: [
    { id: '1', title: 'Criar estrutura do projeto' },
    { id: '2', title: 'Fazer tela de login' }
  ],
  doing: [
    { id: '3', title: 'Conectar autenticação com Firebase' }
  ],
  done: [
    { id: '4', title: 'Instalar dependências iniciais' }
  ]
};

export default function KanbanBoard() {
  return (
    <div className="flex gap-6 overflow-auto p-4 h-full">
      <Column title="A Fazer" tasks={tasksData.todo} />
      <Column title="Fazendo" tasks={tasksData.doing} />
      <Column title="Concluído" tasks={tasksData.done} />
    </div>
  );
}
