import { TaskStatus } from '@prisma/client';
import { prisma } from '../lib/prisma';
import { ActivityLog } from '../models/ActivityLog';
import { AppError } from '../utils/errors';

const assigneeSelect = { select: { id: true, name: true, email: true } };

export const getTask = async (taskId: string) => {
  const task = await prisma.task.findUnique({
    where: { id: taskId },
    include: { assignee: assigneeSelect },
  });
  if (!task) throw new AppError('Task not found', 404);
  return task;
};

export const getProjectTasks = async (projectId: string) => {
  return prisma.task.findMany({
    where: { projectId },
    include: { assignee: assigneeSelect },
    orderBy: { createdAt: 'desc' },
  });
};

export const createTask = async (
  projectId: string,
  userId: string,
  data: { title: string; description?: string; assigneeId?: string }
) => {
  const project = await prisma.project.findUnique({ where: { id: projectId } });
  if (!project) throw new AppError('Project not found', 404);

  const task = await prisma.task.create({
    data: { ...data, projectId },
    include: { assignee: assigneeSelect },
  });

  await ActivityLog.create({
    taskId: task.id,
    userId,
    action: 'TASK_CREATED',
    details: `Task "${task.title}" created`,
  });

  return task;
};

export const updateTask = async (
  taskId: string,
  userId: string,
  data: { title?: string; description?: string; status?: TaskStatus; assigneeId?: string }
) => {
  const task = await prisma.task.findUnique({ where: { id: taskId } });
  if (!task) throw new AppError('Task not found', 404);

  const updated = await prisma.task.update({
    where: { id: taskId },
    data,
    include: { assignee: assigneeSelect },
  });

  await ActivityLog.create({
    taskId,
    userId,
    action: 'TASK_UPDATED',
    details: `Updated fields: ${Object.keys(data).join(', ')}`,
  });

  return updated;
};

export const deleteTask = async (taskId: string, userId: string) => {
  const task = await prisma.task.findUnique({ where: { id: taskId } });
  if (!task) throw new AppError('Task not found', 404);

  await prisma.task.delete({ where: { id: taskId } });

  await ActivityLog.create({
    taskId,
    userId,
    action: 'TASK_DELETED',
    details: `Task "${task.title}" deleted`,
  });
};

export const getTaskActivity = async (taskId: string) => {
  return ActivityLog.find({ taskId }).sort({ createdAt: -1 }).limit(50);
};
