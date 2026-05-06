import { prisma } from '../../../config/prisma';
import type { IConversationRepository } from '../../../domain/repositories/IConversationRepository';
import type { Conversation, CreateConversationInput } from '../../../domain/entities/Conversation';

export class PrismaConversationRepository implements IConversationRepository {
  async create(input: CreateConversationInput): Promise<Conversation> {
    return prisma.conversation.create({ data: input });
  }

  async findById(id: string): Promise<Conversation | null> {
    return prisma.conversation.findUnique({ where: { id } });
  }

  async findBySessionId(sessionId: string): Promise<Conversation | null> {
    return prisma.conversation.findUnique({ where: { sessionId } });
  }

  async findWithMessages(id: string, lastN = 10): Promise<Conversation | null> {
    return prisma.conversation.findUnique({
      where: { id },
      include: {
        messages: {
          orderBy: { createdAt: 'desc' },
          take: lastN,
        },
      },
    }).then((conv) => {
      if (!conv) return null;
      // Invertir para que queden en orden cronológico
      return { ...conv, messages: conv.messages.reverse() };
    });
  }
}
