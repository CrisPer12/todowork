export type TaskStatus = 'todo' | 'in-progress' | 'done';

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  progress: number;
  maxProgress: number;
  date: string;
  comments?: number;
  attachments?: number;
  assignees?: string[];
}

export interface Column {
  id: TaskStatus;
  title: string;
  count: number;
  tasks: Task[];
}
