import type { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { PrismaConversationRepository } from '../../../infrastructure/database/repositories/PrismaConversationRepository';
import { PrismaMessageRepository } from '../../../infrastructure/database/repositories/PrismaMessageRepository';
import { PrismaKnowledgeBaseRepository } from '../../../infrastructure/database/repositories/PrismaKnowledgeBaseRepository';
import { PrismaServiceRepository } from '../../../infrastructure/database/repositories/PrismaServiceRepository';
import { PrismaUserRepository } from '../../../infrastructure/database/repositories/PrismaUserRepository';
import { PrismaBookingRepository } from '../../../infrastructure/database/repositories/PrismaBookingRepository';
import { SendMessageUseCase } from '../../../application/usecases/SendMessageUseCase';
import { GetConversationUseCase } from '../../../application/usecases/GetConversationUseCase';

export const createConversationSchema = z.object({
  sessionId: z.string().min(1, 'sessionId es requerido'),
  userName: z.string().optional(),
  userEmail: z.string().email().optional(),
});

export const sendMessageSchema = z.object({
  content: z.string().min(1, 'El mensaje no puede estar vacío').max(2000),
});

const conversationRepo = new PrismaConversationRepository();
const messageRepo = new PrismaMessageRepository();
const knowledgeBaseRepo = new PrismaKnowledgeBaseRepository();
const serviceRepo = new PrismaServiceRepository();
const userRepo = new PrismaUserRepository();
const bookingRepo = new PrismaBookingRepository();

export class ChatController {
  async createConversation(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const conversation = await conversationRepo.create(req.body);
      res.status(201).json({ data: conversation });
    } catch (err) {
      next(err);
    }
  }

  async getConversation(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const useCase = new GetConversationUseCase(conversationRepo);
      const conversation = await useCase.execute(req.params.id as string);
      res.json({ data: conversation });
    } catch (err) {
      next(err);
    }
  }

  async sendMessage(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const useCase = new SendMessageUseCase(conversationRepo, messageRepo, knowledgeBaseRepo, serviceRepo, userRepo, bookingRepo);
      await useCase.execute(
        { conversationId: req.params.id as string, content: req.body.content },
        res
      );
    } catch (err) {
      // Si los headers SSE ya fueron enviados, no podemos enviar un JSON de error
      if (res.headersSent) {
        res.write(`data: ${JSON.stringify({ type: 'error', message: 'Error procesando la respuesta' })}\n\n`);
        res.end();
        return;
      }
      next(err);
    }
  }
}
