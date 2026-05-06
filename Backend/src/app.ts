import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import { env } from './config/env';
import { errorHandler } from './interfaces/http/middleware/errorHandler';
import healthRoutes from './interfaces/http/routes/health.routes';
import chatRoutes from './interfaces/http/routes/chat.routes';
import knowledgeRoutes from './interfaces/http/routes/knowledge.routes';

const app = express();

// En desarrollo acepta cualquier origen localhost — en producción solo el frontend configurado
const corsOrigin = env.NODE_ENV === 'production'
  ? env.FRONTEND_URL
  : /^http:\/\/localhost(:\d+)?$/;

app.use(cors({ origin: corsOrigin, credentials: true }));

// Log de peticiones HTTP con método, ruta, status y tiempo de respuesta
app.use(morgan('dev'));

app.use(express.json({ limit: '10kb' }));

// Rutas
app.use('/health', healthRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/knowledge', knowledgeRoutes);

// Ruta no encontrada
app.use((_req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

// Manejo centralizado de errores
app.use(errorHandler);

export default app;
