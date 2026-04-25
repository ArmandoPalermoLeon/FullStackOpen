import { Response, NextFunction } from 'express';
import { z } from 'zod';
import { TaskStatus } from '@prisma/client';
import { AuthRequest } from '../middleware/auth.middleware';
import * as taskService from '../services/task.service';

const createTaskSchema = z.object({
  title: z.string().min(1),
  description: z.string().optional(),
  assigneeId: z.string().optional(),
});

const updateTaskSchema = z.object({
  title: z.string().min(1).optional(),
  description: z.string().optional(),
  status: z.nativeEnum(TaskStatus).optional(),
  assigneeId: z.string().nullable().optional(),
});

export const getTask = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    res.json(await taskService.getTask(req.params.taskId));
  } catch (err) {
    next(err);
  }
};

export const getTasks = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    res.json(await taskService.getProjectTasks(req.params.projectId));
  } catch (err) {
    next(err);
  }
};

export const createTask = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const data = createTaskSchema.parse(req.body);
    res.status(201).json(await taskService.createTask(req.params.projectId, req.user!.userId, data));
  } catch (err) {
    next(err);
  }
};

export const updateTask = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const data = updateTaskSchema.parse(req.body);
    res.json(await taskService.updateTask(req.params.taskId, req.user!.userId, data));
  } catch (err) {
    next(err);
  }
};

export const deleteTask = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    await taskService.deleteTask(req.params.taskId, req.user!.userId);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};

export const getTaskActivity = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    res.json(await taskService.getTaskActivity(req.params.taskId));
  } catch (err) {
    next(err);
  }
};
