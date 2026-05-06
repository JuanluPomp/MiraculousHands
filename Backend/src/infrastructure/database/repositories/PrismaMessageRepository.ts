import { prisma } from '../../../config/prisma';
import type { IMessageRepository } from '../../../domain/repositories/IMessageRepository';
import type { Message, CreateMessageInput } from '../../../domain/entities/Message';

export class PrismaMessageRepository implements IMessageRepository {
  async create(input: CreateMessageInput): Promise<Message> {
    return prisma.message.create({ data: input });
  }

  async findByConversationId(conversationId: string, lastN = 10): Promise<Message[]> {
    const messages = await prisma.message.findMany({
      where: { conversationId },
      orderBy: { createdAt: 'desc' },
      take: lastN,
    });
    return messages.reverse();
  }

  async updateContent(id: string, content: string, tokensUsed?: number): Promise<Message> {
    return prisma.message.update({
      where: { id },
      data: { content, ...(tokensUsed !== undefined && { tokensUsed }) },
    });
  }
}
