import jwt from 'jsonwebtoken';
import { env } from '../../config/env';

export interface AdminTokenPayload {
  role: 'admin';
}

export function signAdminToken(): string {
  const payload: AdminTokenPayload = { role: 'admin' };
  return jwt.sign(payload, env.JWT_SECRET, { expiresIn: env.JWT_EXPIRES_IN } as jwt.SignOptions);
}

export function verifyAdminToken(token: string): AdminTokenPayload | null {
  try {
    return jwt.verify(token, env.JWT_SECRET) as AdminTokenPayload;
  } catch {
    return null;
  }
}
