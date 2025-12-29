'use client';

import React from 'react';
import { Progress } from 'rsuite';
import {
  ChatBubbleLeftIcon,
  PaperClipIcon,
  PencilIcon,
  TrashIcon,
} from '@heroicons/react/24/outline';
import { Task } from '../types';
import { getProgressColor } from '../utils/progressColors';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onDragStart: (task: Task) => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({ 
  task, 
  onEdit, 
  onDelete,
  onDragStart 
}) => {
  const progressColor = getProgressColor(task.progress, task.maxProgress);

  const handleDragStart = (e: React.DragEvent) => {
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', task.id);
    onDragStart(task);
    
    // Add visual feedback
    e.currentTarget.classList.add('opacity-50');
  };

  const handleDragEnd = (e: React.DragEvent) => {
    e.currentTarget.classList.remove('opacity-50');
  };

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      className="group bg-[#1e1e1e] rounded-xl p-4 border border-gray-800 hover:border-purple-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/10 cursor-grab active:cursor-grabbing"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-white font-medium text-sm flex-1 pr-2">
          {task.title}
        </h3>
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onEdit(task);
            }}
            className="p-1.5 text-gray-400 hover:text-purple-400 hover:bg-purple-500/10 rounded transition-colors"
            title="Editar"
          >
            <PencilIcon className="w-4 h-4" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete(task.id);
            }}
            className="p-1.5 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded transition-colors"
            title="Deletar"
          >
            <TrashIcon className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Description */}
      {task.description && (
        <p className="text-gray-400 text-xs mb-3 line-clamp-2">
          {task.description}
        </p>
      )}

      {/* Progress */}
      <div className="mb-3">
        <div className="flex items-center justify-between mb-1">
          <span className="text-xs text-gray-500">Progresso</span>
          <span className="text-xs text-gray-400">
            {task.progress}/{task.maxProgress}
          </span>
        </div>
        <Progress.Line
          percent={(task.progress / task.maxProgress) * 100}
          strokeColor={progressColor}
          showInfo={false}
          strokeWidth={6}
        />
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* Comments */}
          {task.comments !== undefined && task.comments > 0 && (
            <div className="flex items-center gap-1 text-gray-500">
              <ChatBubbleLeftIcon className="w-4 h-4" />
              <span className="text-xs">{task.comments}</span>
            </div>
          )}

          {/* Attachments */}
          {task.attachments !== undefined && task.attachments > 0 && (
            <div className="flex items-center gap-1 text-gray-500">
              <PaperClipIcon className="w-4 h-4" />
              <span className="text-xs">{task.attachments}</span>
            </div>
          )}
        </div>

        {/* Date */}
        <span className="text-xs text-gray-500">{task.date}</span>
      </div>

      {/* Assignees */}
      {task.assignees && task.assignees.length > 0 && (
        <div className="flex -space-x-2 mt-3">
          {task.assignees.slice(0, 3).map((assignee, index) => (
            <div
              key={index}
              className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 border-2 border-[#1e1e1e] flex items-center justify-center text-white text-xs font-semibold"
            >
              {assignee.charAt(0).toUpperCase()}
            </div>
          ))}
          {task.assignees.length > 3 && (
            <div className="w-6 h-6 rounded-full bg-gray-700 border-2 border-[#1e1e1e] flex items-center justify-center text-white text-xs">
              +{task.assignees.length - 3}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
