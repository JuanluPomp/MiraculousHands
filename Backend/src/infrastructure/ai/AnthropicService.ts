import Anthropic from '@anthropic-ai/sdk';
import type { Response } from 'express';
import { env } from '../../config/env';
import { MIA_SYSTEM_PROMPT } from './systemPrompt';
import type { Message } from '../../domain/entities/Message';

const anthropic = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY });

const MODEL = 'claude-sonnet-4-6';
const MAX_TOKENS = 1024;
// Límite de vueltas de herramienta por turno — evita loops infinitos si el modelo insiste en llamar herramientas
const MAX_TOOL_ITERATIONS = 4;

export interface StreamResult {
  fullContent: string;
  inputTokens: number;
  outputTokens: number;
}

// Reexportamos el tipo de herramienta del SDK tal cual — esta capa no necesita conocer
// el dominio (reservas, servicios, etc.), solo el protocolo genérico de tool use de Anthropic.
export type ToolDefinition = Anthropic.Tool;

// El caso de uso decide cómo ejecutar cada herramienta y si el resultado es un error;
// esta capa de infraestructura solo orquesta el ciclo streaming + tool use, sin conocer el dominio.
export type ToolExecutor = (name: string, input: unknown) => Promise<{ result: string; isError: boolean }>;

/**
 * Convierte mensajes del dominio al formato que espera la API de Anthropic.
 */
function toAnthropicMessages(messages: Message[]): Anthropic.MessageParam[] {
  return messages.map((m) => ({
    role: m.role as 'user' | 'assistant',
    content: m.content,
  }));
}

/**
 * Fecha y hora actuales en lenguaje natural — sin esto el modelo no tiene forma de saber
 * qué año es "hoy" y puede interpretar mal fechas relativas o parciales (ej. agendar "17 de julio"
 * en el año equivocado). Se recalcula en cada mensaje, por lo que no lleva cache_control.
 */
function buildCurrentDateBlock(): Anthropic.TextBlockParam {
  const formatted = new Intl.DateTimeFormat('es-MX', {
    dateStyle: 'full',
    timeStyle: 'short',
    timeZone: 'America/Tijuana',
  }).format(new Date());

  return {
    type: 'text',
    text: `\n\n## FECHA Y HORA ACTUAL\nHoy es ${formatted} (hora de Tijuana, Baja California). Usa esta referencia para interpretar cualquier fecha relativa o parcial que mencione el visitante (ej. "mañana", "el viernes", "17 de julio") — nunca asumas un año distinto al actual.`,
  };
}

/**
 * Construye el bloque de sistema con el prompt base de Mia y el contexto de conocimiento.
 * Usa prompt caching en el system prompt para reducir costos en llamadas repetidas.
 */
function buildSystemBlocks(knowledgeContext?: string): Anthropic.TextBlockParam[] {
  const blocks: Anthropic.TextBlockParam[] = [
    {
      type: 'text',
      text: MIA_SYSTEM_PROMPT,
      cache_control: { type: 'ephemeral' },
    },
    buildCurrentDateBlock(),
  ];

  if (knowledgeContext) {
    blocks.push({
      type: 'text',
      text: `\n\n## CONTEXTO ADICIONAL RELEVANTE\n${knowledgeContext}`,
      cache_control: { type: 'ephemeral' },
    });
  }

  return blocks;
}

/**
 * Hace streaming de la respuesta de Claude hacia el cliente via SSE.
 * Si el modelo decide usar una herramienta (ej. agendar una cita), la ejecuta via `executeTool`
 * y le devuelve el resultado para que continúe la conversación en lenguaje natural.
 * Devuelve el contenido completo y los tokens usados para persistirlos en BD.
 */
export async function streamChatResponse(
  res: Response,
  history: Message[],
  knowledgeContext: string | undefined,
  tools: ToolDefinition[] = [],
  executeTool?: ToolExecutor
): Promise<StreamResult> {
  const systemBlocks = buildSystemBlocks(knowledgeContext);
  const messages: Anthropic.MessageParam[] = toAnthropicMessages(history);

  let fullContent = '';
  let inputTokens = 0;
  let outputTokens = 0;
  let clientDisconnected = false;
  let activeStream: ReturnType<typeof anthropic.messages.stream> | undefined;

  // Si el visitante cierra la conexión a medias, cancelar el stream activo con Claude
  // para no seguir generando (y pagando) tokens que ya nadie va a recibir.
  const handleClientClose = () => {
    clientDisconnected = true;
    activeStream?.abort();
  };
  res.once('close', handleClientClose);

  try {
    for (let iteration = 0; iteration < MAX_TOOL_ITERATIONS && !clientDisconnected; iteration++) {
      const stream = anthropic.messages.stream({
        model: MODEL,
        max_tokens: MAX_TOKENS,
        system: systemBlocks,
        tools: tools.length > 0 ? tools : undefined,
        messages,
      });
      activeStream = stream;

      for await (const event of stream) {
        if (event.type === 'content_block_delta' && event.delta.type === 'text_delta') {
          const text = event.delta.text;
          fullContent += text;
          res.write(`data: ${JSON.stringify({ type: 'text', text })}\n\n`);
        }
      }

      if (clientDisconnected) break;

      const finalMessage = await stream.finalMessage();
      inputTokens += finalMessage.usage.input_tokens;
      outputTokens += finalMessage.usage.output_tokens;

      // Turno normal terminado — no hay ninguna herramienta que ejecutar
      if (finalMessage.stop_reason !== 'tool_use' || !executeTool) break;

      // El modelo pidió usar una o más herramientas — las ejecutamos y devolvemos
      // los resultados como tool_result para que Claude genere su respuesta final
      messages.push({ role: 'assistant', content: finalMessage.content as unknown as Anthropic.ContentBlockParam[] });

      const toolResultBlocks: Anthropic.ToolResultBlockParam[] = [];
      for (const block of finalMessage.content) {
        if (block.type !== 'tool_use') continue;
        const { result, isError } = await executeTool(block.name, block.input);
        toolResultBlocks.push({
          type: 'tool_result',
          tool_use_id: block.id,
          content: result,
          is_error: isError,
        });
      }
      messages.push({ role: 'user', content: toolResultBlocks });
      // El loop continúa — la siguiente iteración deja que Claude responda en lenguaje natural
    }

    if (!clientDisconnected) {
      res.write(`data: ${JSON.stringify({ type: 'done', inputTokens, outputTokens })}\n\n`);
    }
  } catch (err) {
    // Un error causado por nuestro propio abort() es esperado — no propagarlo
    if (!clientDisconnected) throw err;
  } finally {
    res.off('close', handleClientClose);
  }

  return { fullContent, inputTokens, outputTokens };
}
