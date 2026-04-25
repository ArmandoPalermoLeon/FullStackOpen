import { Response, NextFunction } from 'express';
import { z } from 'zod';
import { AuthRequest } from '../middleware/auth.middleware';
import * as projectService from '../services/project.service';

const createSchema = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
});

const updateSchema = z.object({
  name: z.string().min(1).optional(),
  description: z.string().optional(),
});

export const listProjects = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    res.json(await projectService.listProjects(req.user!.userId));
  } catch (err) {
    next(err);
  }
};

export const getProject = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    res.json(await projectService.getProject(req.params.projectId, req.user!.userId));
  } catch (err) {
    next(err);
  }
};

export const createProject = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const data = createSchema.parse(req.body);
    res.status(201).json(await projectService.createProject(req.user!.userId, data));
  } catch (err) {
    next(err);
  }
};

export const updateProject = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const data = updateSchema.parse(req.body);
    res.json(await projectService.updateProject(req.params.projectId, req.user!.userId, data));
  } catch (err) {
    next(err);
  }
};

export const deleteProject = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    await projectService.deleteProject(req.params.projectId, req.user!.userId);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};
