import type { Request, Response, NextFunction } from 'express';
import { verifyAdminToken } from '../../../infrastructure/auth/jwt';
import { UnauthorizedError } from '../../../shared/errors/AppError';

export function requireAdmin(req: Request, _res: Response, next: NextFunction): void {
  const token = req.cookies?.admin_token as string | undefined;

  if (!token || !verifyAdminToken(token)) {
    return next(new UnauthorizedError());
  }

  next();
}
