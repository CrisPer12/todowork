import { useState, useEffect, useCallback } from 'react';
import { Task } from '../types';
import { TaskStorage } from '../utils/storage';
import { MOCK_TASKS } from '../data/mockTasks';

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load tasks from storage on mount
  useEffect(() => {
    const storedTasks = TaskStorage.load();
    if (storedTasks.length > 0) {
      setTasks(storedTasks);
    } else {
      // Use mock data if no stored tasks
      setTasks(MOCK_TASKS);
      TaskStorage.save(MOCK_TASKS);
    }
    setIsLoaded(true);
  }, []);

  // Save tasks to storage whenever they change
  useEffect(() => {
    if (isLoaded) {
      TaskStorage.save(tasks);
    }
  }, [tasks, isLoaded]);

  const addTask = useCallback((newTask: Omit<Task, 'id'>) => {
    const task: Task = {
      ...newTask,
      id: `task-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    };
    setTasks((prev) => [...prev, task]);
  }, []);

  const updateTask = useCallback((id: string, updates: Partial<Task>) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, ...updates } : task))
    );
  }, []);

  const deleteTask = useCallback((id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }, []);

  const moveTask = useCallback((id: string, newStatus: Task['status']) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, status: newStatus } : task
      )
    );
  }, []);

  const getTasksByStatus = useCallback(
    (status: Task['status']) => {
      return tasks.filter((task) => task.status === status);
    },
    [tasks]
  );

  return {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    moveTask,
    getTasksByStatus,
    isLoaded,
  };
};
