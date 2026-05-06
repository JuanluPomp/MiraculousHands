import type { Message } from './Message';

export interface Conversation {
  id: string;
  sessionId: string;
  userName?: string | null;
  userEmail?: string | null;
  createdAt: Date;
  updatedAt: Date;
  messages?: Message[];
}

export interface CreateConversationInput {
  sessionId: string;
  userName?: string;
  userEmail?: string;
}
