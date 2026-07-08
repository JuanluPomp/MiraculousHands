import rateLimit from 'express-rate-limit';

// Limita mensajes al chatbot por IP — protege el costo de la API de Anthropic
export const chatRateLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Estás enviando mensajes muy rápido. Espera un momento antes de continuar.' },
});

// Limita intentos de inicio de sesión por IP — protege contra fuerza bruta sobre la contraseña de admin
export const loginRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Demasiados intentos de inicio de sesión. Intenta de nuevo más tarde.' },
});
