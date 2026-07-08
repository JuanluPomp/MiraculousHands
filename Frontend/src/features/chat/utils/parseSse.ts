export interface SseEvent {
  type: string;
  [key: string]: unknown;
}

// Extrae eventos SSE completos de un buffer de texto acumulado — devuelve los
// eventos ya parseados y lo que sobra del buffer (una línea incompleta)
export function extractSseEvents(buffer: string): { events: SseEvent[]; remainder: string } {
  const lines = buffer.split("\n");
  const remainder = lines.pop() ?? "";
  const events: SseEvent[] = [];

  for (const line of lines) {
    if (!line.startsWith("data: ")) continue;
    try {
      events.push(JSON.parse(line.slice(6)));
    } catch {
      // línea incompleta o vacía — ignorar
    }
  }

  return { events, remainder };
}
