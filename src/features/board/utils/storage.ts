import { Task } from '../types';

const STORAGE_KEY = 'todo-work-tasks';

export const TaskStorage = {
  save: (tasks: Task[]): void => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
      console.error('Error saving tasks:', error);
    }
  },

  load: (): Task[] => {
    try {
      const data = sessionStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error loading tasks:', error);
      return [];
    }
  },

  clear: (): void => {
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error('Error clearing tasks:', error);
    }
  },
};
