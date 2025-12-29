'use client';

import { useState } from 'react';
import { Sidebar, Header, Column, TaskModal } from '@/features/board/components';
import { useTasks } from '@/features/board/hooks/useTasks';
import { Task } from '@/features/board/types';

export default function BoardPage() {
  const {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    moveTask,
    getTasksByStatus,
    isLoaded,
  } = useTasks();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [newTaskStatus, setNewTaskStatus] = useState<Task['status']>('todo');
  const [draggedTask, setDraggedTask] = useState<Task | null>(null);

  const handleAddTask = (status: Task['status']) => {
    setNewTaskStatus(status);
    setEditingTask(null);
    setIsModalOpen(true);
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleSaveTask = (taskData: Omit<Task, 'id'>) => {
    if (editingTask) {
      updateTask(editingTask.id, taskData);
    } else {
      addTask({ ...taskData, status: newTaskStatus });
    }
  };

  const handleDeleteTask = (id: string) => {
    if (confirm('Tem certeza que deseja deletar esta task?')) {
      deleteTask(id);
    }
  };

  const handleDragStart = (task: Task) => {
    setDraggedTask(task);
  };

  const handleDrop = (newStatus: Task['status']) => {
    if (draggedTask && draggedTask.status !== newStatus) {
      moveTask(draggedTask.id, newStatus);
    }
    setDraggedTask(null);
  };

  const columns = [
    {
      id: 'todo',
      title: 'To do',
      status: 'todo' as const,
      color: 'bg-gray-500',
      tasks: getTasksByStatus('todo'),
    },
    {
      id: 'in-progress',
      title: 'In progress',
      status: 'in-progress' as const,
      color: 'bg-blue-500',
      tasks: getTasksByStatus('in-progress'),
    },
    {
      id: 'done',
      title: 'Done',
      status: 'done' as const,
      color: 'bg-green-500',
      tasks: getTasksByStatus('done'),
    },
  ];

  if (!isLoaded) {
    return (
      <div className="flex h-screen bg-[#0a0a0a] items-center justify-center">
        <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-[#0a0a0a]">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <Header />

        {/* Board */}
        <main className="flex-1 overflow-x-auto overflow-y-hidden">
          <div className="h-full p-6">
            <div className="flex gap-6 h-full">
              {columns.map((column) => (
                <Column
                  key={column.id}
                  title={column.title}
                  status={column.status}
                  tasks={column.tasks}
                  count={column.tasks.length}
                  color={column.color}
                  onAddTask={handleAddTask}
                  onEditTask={handleEditTask}
                  onDeleteTask={handleDeleteTask}
                  onDragStart={handleDragStart}
                  onDrop={handleDrop}
                />
              ))}
            </div>
          </div>
        </main>
      </div>

      {/* Task Modal */}
      <TaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveTask}
        task={editingTask}
      />
    </div>
  );
}
