import { prisma } from '../lib/prisma';
import { AppError } from '../utils/errors';

export const listProjects = async (userId: string) => {
  return prisma.project.findMany({
    where: { ownerId: userId },
    include: { _count: { select: { tasks: true } } },
    orderBy: { createdAt: 'desc' },
  });
};

export const getProject = async (projectId: string, userId: string) => {
  const project = await prisma.project.findUnique({
    where: { id: projectId },
    include: { owner: { select: { id: true, name: true, email: true } } },
  });
  if (!project) throw new AppError('Project not found', 404);
  if (project.ownerId !== userId) throw new AppError('Forbidden', 403);

  // task counts per status — dashboard-ready
  const statsRaw = await prisma.task.groupBy({
    by: ['status'],
    where: { projectId },
    _count: { _all: true },
  });

  const stats = { TODO: 0, IN_PROGRESS: 0, DONE: 0 };
  for (const row of statsRaw) stats[row.status] = row._count._all;

  return { ...project, stats };
};

export const createProject = async (
  userId: string,
  data: { name: string; description?: string }
) => {
  return prisma.project.create({
    data: { ...data, ownerId: userId },
    include: { owner: { select: { id: true, name: true, email: true } } },
  });
};

export const updateProject = async (
  projectId: string,
  userId: string,
  data: { name?: string; description?: string }
) => {
  const project = await prisma.project.findUnique({ where: { id: projectId } });
  if (!project) throw new AppError('Project not found', 404);
  if (project.ownerId !== userId) throw new AppError('Forbidden', 403);

  return prisma.project.update({ where: { id: projectId }, data });
};

export const deleteProject = async (projectId: string, userId: string) => {
  const project = await prisma.project.findUnique({ where: { id: projectId } });
  if (!project) throw new AppError('Project not found', 404);
  if (project.ownerId !== userId) throw new AppError('Forbidden', 403);

  // tasks cascade-delete via Prisma schema (onDelete: Cascade)
  await prisma.project.delete({ where: { id: projectId } });
};
