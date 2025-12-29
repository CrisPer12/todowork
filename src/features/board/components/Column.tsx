'use client';

import React, { useState } from 'react';
import { PlusIcon } from '@heroicons/react/24/outline';
import { TaskCard } from './TaskCard';
import { Task } from '../types';

interface ColumnProps {
  title: string;
  status: Task['status'];
  tasks: Task[];
  count: number;
  color: string;
  onAddTask: (status: Task['status']) => void;
  onEditTask: (task: Task) => void;
  onDeleteTask: (id: string) => void;
  onDragStart: (task: Task) => void;
  onDrop: (status: Task['status']) => void;
}

export const Column: React.FC<ColumnProps> = ({
  title,
  status,
  tasks,
  count,
  color,
  onAddTask,
  onEditTask,
  onDeleteTask,
  onDragStart,
  onDrop,
}) => {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    onDrop(status);
  };

  return (
    <div className="flex-shrink-0 w-80 flex flex-col h-full">
      {/* Column Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className={`w-3 h-3 rounded-full ${color}`}></div>
          <h2 className="text-white font-semibold">{title}</h2>
          <span className="px-2 py-0.5 bg-gray-800 text-gray-400 text-xs rounded-full">
            {count}
          </span>
        </div>
        <button
          onClick={() => onAddTask(status)}
          className="p-1.5 text-gray-400 hover:text-white hover:bg-purple-500/10 rounded-lg transition-colors"
          title="Adicionar task"
        >
          <PlusIcon className="w-5 h-5" />
        </button>
      </div>

      {/* Drop Zone */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`flex-1 overflow-y-auto space-y-3 pr-2 custom-scrollbar rounded-xl transition-all duration-200 ${
          isDragOver
            ? 'bg-purple-500/10 border-2 border-dashed border-purple-500'
            : 'border-2 border-transparent'
        }`}
      >
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onEdit={onEditTask}
            onDelete={onDeleteTask}
            onDragStart={onDragStart}
          />
        ))}
        {tasks.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mb-3">
              <PlusIcon className="w-8 h-8 text-gray-600" />
            </div>
            <p className="text-gray-500 text-sm mb-2">
              {isDragOver ? 'Solte aqui' : 'Nenhuma task'}
            </p>
            {!isDragOver && (
              <button
                onClick={() => onAddTask(status)}
                className="text-purple-400 hover:text-purple-300 text-sm font-medium transition-colors"
              >
                Criar primeira task
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
