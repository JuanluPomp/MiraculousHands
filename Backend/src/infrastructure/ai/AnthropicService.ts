import Anthropic from '@anthropic-ai/sdk';
import type { Response } from 'express';
import { env } from '../../config/env';
import { MIA_SYSTEM_PROMPT } from './systemPrompt';
import type { Message } from '../../domain/entities/Message';

const anthropic = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY });

const MODEL = 'claude-sonnet-4-6';
const MAX_TOKENS = 1024;

export interface StreamResult {
  fullContent: string;
  inputTokens: number;
  outputTokens: number;
}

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
 * Devuelve el contenido completo y los tokens usados para persistirlos en BD.
 */
export async function streamChatResponse(
  res: Response,
  history: Message[],
  knowledgeContext?: string
): Promise<StreamResult> {
  const systemBlocks = buildSystemBlocks(knowledgeContext);
  const anthropicMessages = toAnthropicMessages(history);

  let fullContent = '';
  let inputTokens = 0;
  let outputTokens = 0;
  let clientDisconnected = false;

  const stream = anthropic.messages.stream({
    model: MODEL,
    max_tokens: MAX_TOKENS,
    system: systemBlocks,
    messages: anthropicMessages,
  });

  // Si el visitante cierra la conexión a medias, cancelar el stream con Claude
  // para no seguir generando (y pagando) tokens que ya nadie va a recibir.
  const handleClientClose = () => {
    clientDisconnected = true;
    stream.abort();
  };
  res.once('close', handleClientClose);

  try {
    for await (const event of stream) {
      if (event.type === 'content_block_delta' && event.delta.type === 'text_delta') {
        const text = event.delta.text;
        fullContent += text;
        res.write(`data: ${JSON.stringify({ type: 'text', text })}\n\n`);
      }
    }

    if (!clientDisconnected) {
      const finalMessage = await stream.finalMessage();
      inputTokens = finalMessage.usage.input_tokens;
      outputTokens = finalMessage.usage.output_tokens;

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
