import { API_URL } from "@/shared/config/env";
import type { BackendMessage, Message } from "../types/chat.types";
import { extractSseEvents } from "../utils/parseSse";

export async function createConversation(): Promise<string> {
  const res = await fetch(`${API_URL}/api/chat/conversations`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ sessionId: crypto.randomUUID() }),
  });

  if (!res.ok) throw new Error("No se pudo iniciar la conversación");

  const { data } = await res.json();
  return data.id;
}

export async function loadConversation(conversationId: string): Promise<Message[]> {
  const res = await fetch(`${API_URL}/api/chat/conversations/${conversationId}`);
  if (!res.ok) throw new Error("Conversación no encontrada");

  const { data } = await res.json();
  const history: BackendMessage[] = data.messages ?? [];
  return history.map((m) => ({ id: m.id, role: m.role, text: m.content }));
}

interface StreamMessageOptions {
  conversationId: string;
  content: string;
  signal: AbortSignal;
  onToken: (accumulated: string) => void;
}

// Hace streaming de la respuesta de Mia via SSE, entregando el texto acumulado en cada token
export async function streamMessage({
  conversationId,
  content,
  signal,
  onToken,
}: StreamMessageOptions): Promise<string> {
  const response = await fetch(`${API_URL}/api/chat/conversations/${conversationId}/messages`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ content }),
    signal,
  });

  if (response.status === 429) {
    throw new Error("RATE_LIMITED");
  }

  if (!response.ok || !response.body) {
    throw new Error("Error al contactar con el asistente");
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let accumulated = "";
  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });

    const { events, remainder } = extractSseEvents(buffer);
    buffer = remainder;

    for (const event of events) {
      if (event.type === "text" && typeof event.text === "string") {
        accumulated += event.text;
        onToken(accumulated);
      }
    }
  }

  return accumulated;
}
