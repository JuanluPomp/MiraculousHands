import type { Request, Response, NextFunction } from 'express';
import { AppError } from '../../../shared/errors/AppError';

export function errorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (err instanceof AppError && err.isOperational) {
    res.status(err.statusCode).json({ error: err.message });
    return;
  }

  // Error inesperado — no exponer detalles internos en producción
  console.error(err);
  res.status(500).json({ error: 'Error interno del servidor' });
}
