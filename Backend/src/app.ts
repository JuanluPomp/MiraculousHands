import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import { env } from './config/env';
import { errorHandler } from './interfaces/http/middleware/errorHandler';
import healthRoutes from './interfaces/http/routes/health.routes';
import chatRoutes from './interfaces/http/routes/chat.routes';
import knowledgeBaseRoutes from './interfaces/http/routes/knowledgeBase.routes';
import bookingRoutes from './interfaces/http/routes/booking.routes';
import authRoutes from './interfaces/http/routes/auth.routes';
import serviceRoutes from './interfaces/http/routes/service.routes';

const app = express();

// En desarrollo acepta cualquier origen localhost — en producción solo el frontend configurado
const corsOrigin = env.NODE_ENV === 'production'
  ? env.FRONTEND_URL
  : /^http:\/\/localhost(:\d+)?$/;

app.use(cors({ origin: corsOrigin, credentials: true }));

// Log de peticiones HTTP con método, ruta, status y tiempo de respuesta
app.use(morgan('dev'));

app.use(express.json({ limit: '10kb' }));
app.use(cookieParser());

// Rutas
app.use('/health', healthRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/knowledge-base', knowledgeBaseRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/services', serviceRoutes);

// Ruta no encontrada
app.use((_req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

// Manejo centralizado de errores
app.use(errorHandler);

export default app;
