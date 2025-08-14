'use client';

import TaskCard from './TaskCard';

interface ColumnProps {
  title: string;
  tasks: {
    id: string;
    title: string;
    description?: string;
  }[];
}

export default function Column({ title, tasks }: ColumnProps) {
  return (
    <div className="bg-gray-100 p-4 rounded-xl w-80 flex-shrink-0">
      <h2 className="text-lg font-semibold mb-4">{title}</h2>
      {tasks.map((task) => (
        <TaskCard key={task.id} title={task.title} description={task.description} />
      ))}
    </div>
  );
}
