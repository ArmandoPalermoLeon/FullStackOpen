export type TaskStatus = 'TODO' | 'IN_PROGRESS' | 'DONE';

export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: string;
}

export interface Project {
  id: string;
  name: string;
  description?: string;
  ownerId: string;
  owner: Pick<User, 'id' | 'name' | 'email'>;
  createdAt: string;
  updatedAt: string;
  _count?: { tasks: number };
  stats?: Record<TaskStatus, number>;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  projectId: string;
  assigneeId?: string;
  assignee?: Pick<User, 'id' | 'name' | 'email'> | null;
  createdAt: string;
  updatedAt: string;
}

export interface ActivityLog {
  _id: string;
  taskId: string;
  userId: string;
  action: string;
  details?: string;
  createdAt: string;
}
