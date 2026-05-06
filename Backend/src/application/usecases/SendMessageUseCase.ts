import type { Response } from 'express';
import { streamChatResponse } from '../../infrastructure/ai/AnthropicService';
import type { IConversationRepository } from '../../domain/repositories/IConversationRepository';
import type { IMessageRepository } from '../../domain/repositories/IMessageRepository';
import type { IKnowledgeRepository } from '../../domain/repositories/IKnowledgeRepository';
import { NotFoundError } from '../../shared/errors/AppError';

interface SendMessageInput {
  conversationId: string;
  content: string;
}

export class SendMessageUseCase {
  constructor(
    private conversationRepo: IConversationRepository,
    private messageRepo: IMessageRepository,
    private knowledgeRepo: IKnowledgeRepository
  ) {}

  async execute(input: SendMessageInput, res: Response): Promise<void> {
    const { conversationId, content } = input;

    // Verificar que la conversación exista
    const conversation = await this.conversationRepo.findById(conversationId);
    if (!conversation) throw new NotFoundError('Conversación');

    // Guardar mensaje del usuario
    await this.messageRepo.create({
      conversationId,
      role: 'user',
      content,
    });

    // Recuperar historial reciente (últimos 10 mensajes) para contexto
    const history = await this.messageRepo.findByConversationId(conversationId, 10);

    // Buscar conocimiento relevante en la base de datos
    const knowledgeEntries = await this.knowledgeRepo.search(content, 4);
    const knowledgeContext = knowledgeEntries.length > 0
      ? knowledgeEntries.map((e) => `**${e.title}**\n${e.content}`).join('\n\n')
      : undefined;

    // Configurar headers SSE antes de iniciar el stream
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.flushHeaders();

    // Hacer streaming de la respuesta de Claude
    const { fullContent, inputTokens, outputTokens } = await streamChatResponse(
      res,
      history,
      knowledgeContext
    );

    // Persistir la respuesta completa del asistente una vez terminado el stream
    await this.messageRepo.create({
      conversationId,
      role: 'assistant',
      content: fullContent,
      tokensUsed: inputTokens + outputTokens,
    });

    res.end();
  }
}
