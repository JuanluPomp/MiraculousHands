import type { Request, Response, NextFunction } from 'express';
import crypto from 'node:crypto';
import { z } from 'zod';
import { env } from '../../../config/env';
import { signAdminToken } from '../../../infrastructure/auth/jwt';
import { UnauthorizedError } from '../../../shared/errors/AppError';

export const loginSchema = z.object({
  password: z.string().min(1, 'La contraseña es requerida'),
});

const COOKIE_NAME = 'admin_token';
// Debe coincidir con JWT_EXPIRES_IN (8h por defecto) — mantener sincronizado si ese valor cambia
const COOKIE_MAX_AGE = 8 * 60 * 60 * 1000;

// Comparación de tiempo constante sobre hashes de igual longitud — evita filtrar
// la contraseña real por diferencias de tiempo en la comparación
function safeCompare(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a).digest();
  const hashB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

export class AuthController {
  async login(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { password } = req.body;

      if (!safeCompare(password, env.ADMIN_PASSWORD)) {
        throw new UnauthorizedError('Contraseña incorrecta');
      }

      const token = signAdminToken();

      // SameSite=Strict funciona en dev porque frontend y backend comparten
      // dominio registrable (localhost). En producción con dominios distintos
      // esto deberá revisarse (proxy inverso o SameSite=None + HTTPS).
      res.cookie(COOKIE_NAME, token, {
        httpOnly: true,
        secure: env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: COOKIE_MAX_AGE,
        path: '/',
      });

      res.json({ data: { authenticated: true } });
    } catch (err) {
      next(err);
    }
  }

  async logout(_req: Request, res: Response): Promise<void> {
    res.clearCookie(COOKIE_NAME, { path: '/' });
    res.json({ data: { authenticated: false } });
  }

  async me(_req: Request, res: Response): Promise<void> {
    // Si llegamos aquí, requireAdmin ya validó el token
    res.json({ data: { authenticated: true } });
  }
}
