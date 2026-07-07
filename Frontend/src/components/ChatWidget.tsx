import { useState, useRef, useEffect, useCallback } from "react";
import { MessageCircle, X, Send, Sparkles } from "lucide-react";

// URL del backend — actualizar en producción con la URL real
const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000";

// Clave de localStorage donde persiste el id de la conversación activa
const CONVERSATION_STORAGE_KEY = "mia_conversation_id";

type Message = {
  id: string;
  role: "user" | "assistant";
  text: string;
};

// Forma de un mensaje tal como lo devuelve el backend
type BackendMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

const WELCOME: Message = {
  id: "welcome",
  role: "assistant",
  text: "Hola, soy Mia, el asistente de Manos Milagrosas. ¿En qué le puedo ayudar hoy?",
};

export const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([WELCOME]);
  const [inputValue, setInputValue] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamingText, setStreamingText] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const conversationIdRef = useRef<string | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isStreaming, streamingText]);

  useEffect(() => {
    if (isOpen) {
      const t = setTimeout(() => inputRef.current?.focus(), 360);
      return () => clearTimeout(t);
    }
  }, [isOpen]);

  // Al montar, si existe una conversación previa en localStorage, recupera su historial
  useEffect(() => {
    const storedId = localStorage.getItem(CONVERSATION_STORAGE_KEY);
    if (!storedId) return;

    const loadConversation = async () => {
      try {
        const res = await fetch(`${API_URL}/api/chat/conversations/${storedId}`);
        if (!res.ok) throw new Error("Conversación no encontrada");

        const { data } = await res.json();
        conversationIdRef.current = data.id;

        if (data.messages?.length) {
          setMessages(
            data.messages.map((m: BackendMessage) => ({
              id: m.id,
              role: m.role,
              text: m.content,
            }))
          );
        }
      } catch {
        // La conversación guardada ya no existe — limpiar y empezar de cero
        localStorage.removeItem(CONVERSATION_STORAGE_KEY);
      }
    };

    loadConversation();
  }, []);

  // Crea una conversación en el backend y devuelve su ID
  const ensureConversation = useCallback(async (): Promise<string> => {
    if (conversationIdRef.current) return conversationIdRef.current;

    const res = await fetch(`${API_URL}/api/chat/conversations`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId: crypto.randomUUID() }),
    });

    if (!res.ok) throw new Error("No se pudo iniciar la conversación");

    const { data } = await res.json();
    conversationIdRef.current = data.id;
    localStorage.setItem(CONVERSATION_STORAGE_KEY, data.id);
    return data.id;
  }, []);

  const handleSend = async () => {
    const text = inputValue.trim();
    if (!text || isStreaming) return;

    // Agregar mensaje del usuario inmediatamente
    setMessages((prev) => [...prev, { id: crypto.randomUUID(), role: "user", text }]);
    setInputValue("");
    setIsStreaming(true);
    setStreamingText("");

    try {
      const conversationId = await ensureConversation();

      const controller = new AbortController();
      abortControllerRef.current = controller;

      const response = await fetch(
        `${API_URL}/api/chat/conversations/${conversationId}/messages`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ content: text }),
          signal: controller.signal,
        }
      );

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

        // Procesar todas las líneas SSE completas del buffer
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";

        for (const line of lines) {
          if (!line.startsWith("data: ")) continue;
          try {
            const payload = JSON.parse(line.slice(6));
            if (payload.type === "text") {
              accumulated += payload.text;
              setStreamingText(accumulated);
            }
          } catch {
            // línea incompleta o vacía — ignorar
          }
        }
      }

      // Stream terminado: pasar el texto acumulado a la lista de mensajes
      if (accumulated) {
        setMessages((prev) => [
          ...prev,
          { id: crypto.randomUUID(), role: "assistant", text: accumulated },
        ]);
      }
    } catch (err: unknown) {
      if (err instanceof Error && err.name === "AbortError") return;

      const isRateLimited = err instanceof Error && err.message === "RATE_LIMITED";

      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          text: isRateLimited
            ? "Estás enviando mensajes muy rápido. Espera un momento antes de continuar."
            : "Lo siento, hubo un problema al conectar con el asistente. Por favor intente de nuevo.",
        },
      ]);
    } finally {
      setIsStreaming(false);
      setStreamingText("");
      abortControllerRef.current = null;
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end gap-3">
      {/* ── Chat panel ── */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="Asistente virtual Manos Milagrosas"
          className="w-[calc(100vw-3rem)] sm:w-[380px] rounded-3xl bg-background border border-border overflow-hidden"
          style={{
            boxShadow:
              "0 24px 80px -16px hsl(0 0% 16% / 0.18), 0 8px 32px -8px hsl(34 42% 52% / 0.12)",
            animation: "chatPanelIn 0.45s var(--ease-luxe) both",
          }}
        >
          {/* Header */}
          <div
            className="px-5 py-4 flex items-center gap-3"
            style={{ background: "var(--gradient-dark)" }}
          >
            <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-gold/15 border border-gold/25">
              <Sparkles className="h-[18px] w-[18px] text-gold" />
            </div>

            <div className="flex-1 min-w-0">
              <p className="font-serif text-sm leading-none text-white mb-[5px]">
                Mia — Asistente Virtual
              </p>
              <p className="text-[11px] text-sage/70 flex items-center gap-1.5">
                <span className="inline-block h-[6px] w-[6px] rounded-full bg-sage animate-pulse" />
                Manos Milagrosas
              </p>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              aria-label="Cerrar chat"
              className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white/70 hover:text-white transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div
            aria-live="polite"
            aria-atomic="false"
            className="h-[340px] overflow-y-auto px-4 py-5 space-y-3 scroll-smooth"
            style={{ background: "hsl(var(--cream) / 0.45)" }}
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex items-end gap-2 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
                style={{ animation: "msgIn 0.35s var(--ease-luxe) both" }}
              >
                {msg.role === "assistant" && (
                  <div className="flex-shrink-0 h-7 w-7 rounded-full flex items-center justify-center border border-sage/30 bg-gradient-to-br from-[hsl(var(--sage-soft))] to-[hsl(var(--sage)/0.55)]">
                    <Sparkles className="h-3 w-3 text-[hsl(var(--sage-deep))]" />
                  </div>
                )}
                <div
                  className={`max-w-[78%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "rounded-br-[4px] text-charcoal"
                      : "rounded-bl-[4px] bg-background border border-border text-foreground"
                  }`}
                  style={
                    msg.role === "user"
                      ? { background: "var(--gradient-gold)" }
                      : {}
                  }
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {/* Respuesta en streaming — texto aparece token a token */}
            {isStreaming && (
              <div
                className="flex items-end gap-2"
                style={{ animation: "msgIn 0.35s var(--ease-luxe) both" }}
              >
                <div className="flex-shrink-0 h-7 w-7 rounded-full flex items-center justify-center border border-sage/30 bg-gradient-to-br from-[hsl(var(--sage-soft))] to-[hsl(var(--sage)/0.55)]">
                  <Sparkles className="h-3 w-3 text-[hsl(var(--sage-deep))]" />
                </div>

                {streamingText ? (
                  // Texto llegando — mostrar mensaje creciente
                  <div className="max-w-[78%] rounded-2xl rounded-bl-[4px] px-4 py-2.5 bg-background border border-border text-foreground text-sm leading-relaxed">
                    {streamingText}
                    <span
                      aria-hidden="true"
                      className="inline-block w-[2px] h-[13px] ml-[2px] mb-[-2px] bg-[hsl(var(--sage-deep)/0.7)] rounded-full"
                      style={{ animation: "typingDot 0.9s ease-in-out infinite" }}
                    />
                  </div>
                ) : (
                  // Esperando primera respuesta — puntos de carga
                  <div className="bg-background border border-border rounded-2xl rounded-bl-[4px] px-4 py-3.5 flex gap-1.5 items-center">
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[hsl(var(--sage-deep)/0.5)] inline-block"
                        style={{ animation: `typingDot 1.1s ${i * 0.18}s ease-in-out infinite` }}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}

            <div ref={messagesEndRef} aria-hidden="true" />
          </div>

          {/* Input */}
          <div className="border-t border-border bg-background px-4 py-3 flex items-center gap-2">
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Escribe tu mensaje…"
              aria-label="Escribe un mensaje a Mia"
              className="flex-1 rounded-full border border-input bg-[hsl(var(--cream)/0.5)] px-4 py-2.5 text-sm focus:outline-none focus:border-[hsl(var(--gold))] focus:ring-2 focus:ring-[hsl(var(--gold)/0.2)] transition placeholder:text-muted-foreground/50"
            />
            <button
              onClick={handleSend}
              disabled={!inputValue.trim() || isStreaming}
              aria-label="Enviar mensaje"
              className="btn-shimmer flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full disabled:opacity-40 disabled:pointer-events-none hover:-translate-y-0.5 active:scale-95 transition-all"
              style={{
                background: "var(--gradient-gold)",
                boxShadow: "var(--shadow-gold)",
              }}
            >
              <Send className="h-4 w-4 text-charcoal" />
            </button>
          </div>
        </div>
      )}

      {/* ── Trigger bubble ── */}
      <button
        onClick={() => setIsOpen((v) => !v)}
        aria-label={isOpen ? "Cerrar asistente virtual" : "Abrir asistente virtual"}
        aria-expanded={isOpen}
        className="relative flex h-14 w-14 items-center justify-center rounded-full hover:-translate-y-1 active:scale-95 transition-all duration-300"
        style={{
          background: "var(--gradient-gold)",
          boxShadow: isOpen ? "var(--shadow-elegant)" : "var(--shadow-gold)",
        }}
      >
        {/* Pulse ring — only when closed */}
        {!isOpen && (
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-[hsl(var(--gold)/0.5)]"
            style={{ animation: "chatPulse 2.8s ease-out infinite" }}
          />
        )}

        {/* MessageCircle → X morph */}
        <MessageCircle
          aria-hidden="true"
          className="h-6 w-6 text-charcoal absolute transition-all duration-300"
          style={{
            opacity: isOpen ? 0 : 1,
            transform: isOpen ? "scale(0.55) rotate(-15deg)" : "scale(1) rotate(0deg)",
          }}
        />
        <X
          aria-hidden="true"
          className="h-6 w-6 text-charcoal absolute transition-all duration-300"
          style={{
            opacity: isOpen ? 1 : 0,
            transform: isOpen ? "scale(1) rotate(0deg)" : "scale(0.55) rotate(15deg)",
          }}
        />
      </button>
    </div>
  );
};
