import type { Conversation, CreateConversationInput } from '../entities/Conversation';

export interface IConversationRepository {
  create(input: CreateConversationInput): Promise<Conversation>;
  findById(id: string): Promise<Conversation | null>;
  findBySessionId(sessionId: string): Promise<Conversation | null>;
  findWithMessages(id: string, lastN?: number): Promise<Conversation | null>;
}
