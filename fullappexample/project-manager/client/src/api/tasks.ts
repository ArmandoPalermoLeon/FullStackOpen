import { api } from './client';
import type { Task, ActivityLog, TaskStatus } from '../types';

export const tasksApi = {
  list: (projectId: string) =>
    api.get<Task[]>(`/projects/${projectId}/tasks`),
  create: (projectId: string, data: { title: string; description?: string }) =>
    api.post<Task>(`/projects/${projectId}/tasks`, data),
  update: (projectId: string, taskId: string, data: { title?: string; status?: TaskStatus; description?: string }) =>
    api.patch<Task>(`/projects/${projectId}/tasks/${taskId}`, data),
  delete: (projectId: string, taskId: string) =>
    api.delete<void>(`/projects/${projectId}/tasks/${taskId}`),
  activity: (projectId: string, taskId: string) =>
    api.get<ActivityLog[]>(`/projects/${projectId}/tasks/${taskId}/activity`),
};
