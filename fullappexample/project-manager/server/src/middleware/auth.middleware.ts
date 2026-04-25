import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../utils/jwt';
import { AppError } from '../utils/errors';

export interface AuthRequest extends Request {
  user?: { userId: string; email: string };
}

export const authenticate = (req: AuthRequest, _res: Response, next: NextFunction): void => {
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith('Bearer ')) {
    next(new AppError('No token provided', 401));
    return;
  }

  try {
    req.user = verifyToken(authHeader.split(' ')[1]);
    next();
  } catch {
    next(new AppError('Invalid or expired token', 401));
  }
};
