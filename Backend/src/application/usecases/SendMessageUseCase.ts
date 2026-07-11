import type { Response } from 'express';
import { streamChatResponse, type ToolDefinition, type ToolExecutor } from '../../infrastructure/ai/AnthropicService';
import type { IConversationRepository } from '../../domain/repositories/IConversationRepository';
import type { IMessageRepository } from '../../domain/repositories/IMessageRepository';
import type { IKnowledgeBaseRepository } from '../../domain/repositories/IKnowledgeBaseRepository';
import type { IServiceRepository } from '../../domain/repositories/IServiceRepository';
import type { IUserRepository } from '../../domain/repositories/IUserRepository';
import type { IBookingRepository } from '../../domain/repositories/IBookingRepository';
import { CreateBookingUseCase } from './CreateBookingUseCase';
import { createBookingSchema } from '../../interfaces/http/controllers/BookingController';
import { NotFoundError } from '../../shared/errors/AppError';

interface SendMessageInput {
  conversationId: string;
  content: string;
}

// Definición de la herramienta que le permite a Mia agendar una cita directamente
// durante la conversación, reutilizando la misma validación que usa el formulario web.
const createBookingTool: ToolDefinition = {
  name: 'create_booking',
  description:
    'Crea una cita para el visitante una vez que se han confirmado con él todos los datos necesarios: ' +
    'nombre, teléfono, correo, servicio deseado, modalidad y fecha/hora preferida. ' +
    'Solo debe llamarse después de recopilar y confirmar verbalmente estos datos — nunca con información incompleta o adivinada.',
  input_schema: {
    type: 'object',
    properties: {
      name: { type: 'string', description: 'Nombre completo del visitante' },
      phone: { type: 'string', description: 'Teléfono de contacto (7-20 caracteres, dígitos y + - ( ) espacios)' },
      email: { type: 'string', description: 'Correo electrónico válido' },
      serviceId: {
        type: 'string',
        description: 'El id EXACTO de uno de los servicios del CATÁLOGO DE SERVICIOS inyectado en el contexto — nunca inventar un id',
      },
      modality: { type: 'string', enum: ['clinica', 'domicilio'], description: 'Modalidad de la cita' },
      preferredDateTime: {
        type: 'string',
        description: 'Fecha y hora preferida en formato ISO 8601 (ej. 2026-07-15T16:00:00), ya confirmada con el usuario',
      },
      message: { type: 'string', description: 'Notas adicionales opcionales del visitante' },
    },
    required: ['name', 'phone', 'email', 'serviceId', 'modality', 'preferredDateTime'],
  },
};

export class SendMessageUseCase {
  constructor(
    private conversationRepo: IConversationRepository,
    private messageRepo: IMessageRepository,
    private knowledgeBaseRepo: IKnowledgeBaseRepository,
    private serviceRepo: IServiceRepository,
    private userRepo: IUserRepository,
    private bookingRepo: IBookingRepository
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

    // El catálogo completo de servicios activos se inyecta siempre — no depende de que el
    // mensaje del visitante coincida léxicamente con algún servicio (a diferencia de la búsqueda
    // por relevancia, que sí sigue usándose para la base de conocimiento general/FAQ).
    const [knowledgeEntries, services] = await Promise.all([
      this.knowledgeBaseRepo.search(content, 3),
      this.serviceRepo.findAll(true),
    ]);

    const serviceCatalogBlock =
      services.length > 0
        ? services
            .map((s) => {
              const price = s.price != null ? `$${s.price} MXN` : 'Precio variable (consultar)';
              return `- **${s.name}** (id: ${s.id}, ${s.category}, ${s.durationMinutes} min) — ${price}\n  ${s.description}`;
            })
            .join('\n')
        : undefined;

    const blocks: string[] = [];
    if (serviceCatalogBlock) {
      blocks.push(`## CATÁLOGO DE SERVICIOS (fuente de verdad — usa exactamente estos nombres, ids, duraciones y precios)\n${serviceCatalogBlock}`);
    }
    blocks.push(...knowledgeEntries.map((e) => `**${e.title}**\n${e.content}`));

    const knowledgeContext = blocks.length > 0 ? blocks.join('\n\n') : undefined;

    // Ejecuta la herramienta de agendado — valida con el mismo schema que usa el formulario web
    // y nunca lanza: cualquier error se devuelve como tool_result con is_error para que Mia
    // pueda disculparse y pedir la corrección en lenguaje natural, sin romper el stream SSE.
    const executeTool: ToolExecutor = async (name, rawInput) => {
      if (name !== 'create_booking') {
        return { result: `Herramienta desconocida: ${name}`, isError: true };
      }

      const parsed = createBookingSchema.omit({ conversationId: true }).safeParse(rawInput);
      if (!parsed.success) {
        const message = parsed.error.issues.map((issue) => issue.message).join(' ');
        return { result: `Datos inválidos para agendar la cita: ${message}`, isError: true };
      }

      try {
        const createBookingUseCase = new CreateBookingUseCase(this.userRepo, this.bookingRepo, this.serviceRepo);
        const booking = await createBookingUseCase.execute({ ...parsed.data, conversationId });
        return {
          result: `Cita creada exitosamente. Número de confirmación: ${booking.bookingNumber}. Estado: pendiente de confirmación por parte de Nicol.`,
          isError: false,
        };
      } catch (err) {
        if (err instanceof NotFoundError) {
          return {
            result: 'El servicio indicado no existe o ya no está disponible. Revisa el catálogo de servicios e intenta con un id válido.',
            isError: true,
          };
        }
        return {
          result: `No se pudo crear la cita: ${err instanceof Error ? err.message : 'error desconocido'}`,
          isError: true,
        };
      }
    };

    // Configurar headers SSE antes de iniciar el stream
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.flushHeaders();

    // Hacer streaming de la respuesta de Claude, con la herramienta de agendado disponible
    const { fullContent, inputTokens, outputTokens } = await streamChatResponse(
      res,
      history,
      knowledgeContext,
      [createBookingTool],
      executeTool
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
