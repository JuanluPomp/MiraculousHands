import type { IConversationRepository } from '../../domain/repositories/IConversationRepository';
import type { Conversation } from '../../domain/entities/Conversation';
import { NotFoundError } from '../../shared/errors/AppError';

export class GetConversationUseCase {
  constructor(private conversationRepo: IConversationRepository) {}

  async execute(id: string): Promise<Conversation> {
    const conversation = await this.conversationRepo.findWithMessages(id, 50);
    if (!conversation) throw new NotFoundError('Conversación');
    return conversation;
  }
}
