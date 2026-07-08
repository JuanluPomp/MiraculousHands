import type { Response } from 'express';
import { streamChatResponse } from '../../infrastructure/ai/AnthropicService';
import type { IConversationRepository } from '../../domain/repositories/IConversationRepository';
import type { IMessageRepository } from '../../domain/repositories/IMessageRepository';
import type { IKnowledgeBaseRepository } from '../../domain/repositories/IKnowledgeBaseRepository';
import type { IServiceRepository } from '../../domain/repositories/IServiceRepository';
import { NotFoundError } from '../../shared/errors/AppError';

interface SendMessageInput {
  conversationId: string;
  content: string;
}

export class SendMessageUseCase {
  constructor(
    private conversationRepo: IConversationRepository,
    private messageRepo: IMessageRepository,
    private knowledgeBaseRepo: IKnowledgeBaseRepository,
    private serviceRepo: IServiceRepository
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

    // Buscar conocimiento relevante — tanto en la base de conocimiento general
    // como en el catálogo de servicios, y combinar ambos resultados
    const [knowledgeEntries, services] = await Promise.all([
      this.knowledgeBaseRepo.search(content, 3),
      this.serviceRepo.search(content, 3),
    ]);

    const blocks = [
      ...knowledgeEntries.map((e) => `**${e.title}**\n${e.content}`),
      ...services.map((s) => `**Servicio: ${s.name}**\n${s.description}`),
    ];
    const knowledgeContext = blocks.length > 0 ? blocks.join('\n\n') : undefined;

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

    // Persistir la respuesta del asistente — solo si llegó a generarse algo de contenido
    if (fullContent) {
      await this.messageRepo.create({
        conversationId,
        role: 'assistant',
        content: fullContent,
        tokensUsed: inputTokens + outputTokens,
      });
    }

    // La conexión pudo haberse cerrado ya si el visitante se desconectó a medias
    if (!res.writableEnded) res.end();
  }
}
