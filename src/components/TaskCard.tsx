'use client';

interface TaskCardProps {
  title: string;
  description?: string;
}

export default function TaskCard({ title, description }: TaskCardProps) {
  return (
    <div className="bg-white p-4 rounded-lg shadow mb-4">
      <h3 className="font-bold text-gray-800">{title}</h3>
      {description && <p className="text-sm text-gray-600 mt-1">{description}</p>}
    </div>
  );
}
