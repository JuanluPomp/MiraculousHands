import type { Message, CreateMessageInput } from '../entities/Message';

export interface IMessageRepository {
  create(input: CreateMessageInput): Promise<Message>;
  findByConversationId(conversationId: string, lastN?: number): Promise<Message[]>;
  updateContent(id: string, content: string, tokensUsed?: number): Promise<Message>;
}
