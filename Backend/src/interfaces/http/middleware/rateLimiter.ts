import rateLimit from 'express-rate-limit';

// Limita mensajes al chatbot por IP — protege el costo de la API de Anthropic
export const chatRateLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Estás enviando mensajes muy rápido. Espera un momento antes de continuar.' },
});
