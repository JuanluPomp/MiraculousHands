import { useState, useRef, useEffect, useCallback } from "react";
import type { Message } from "../types/chat.types";
import { createConversation, loadConversation, streamMessage } from "../services/chat.service";
import {
  getStoredConversationId,
  setStoredConversationId,
  clearStoredConversationId,
} from "../utils/conversationStorage";

const WELCOME: Message = {
  id: "welcome",
  role: "assistant",
  text: "Hola, soy Mia, el asistente de Manos Milagrosas. ¿En qué le puedo ayudar hoy?",
};

export function useChatWidget() {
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
    const storedId = getStoredConversationId();
    if (!storedId) return;

    loadConversation(storedId)
      .then((history) => {
        conversationIdRef.current = storedId;
        if (history.length) setMessages(history);
      })
      .catch(() => {
        // La conversación guardada ya no existe — limpiar y empezar de cero
        clearStoredConversationId();
      });
  }, []);

  // Crea una conversación en el backend y devuelve su ID
  const ensureConversation = useCallback(async (): Promise<string> => {
    if (conversationIdRef.current) return conversationIdRef.current;

    const id = await createConversation();
    conversationIdRef.current = id;
    setStoredConversationId(id);
    return id;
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

      const accumulated = await streamMessage({
        conversationId,
        content: text,
        signal: controller.signal,
        onToken: setStreamingText,
      });

      // Stream terminado: pasar el texto acumulado a la lista de mensajes
      if (accumulated) {
        setMessages((prev) => [...prev, { id: crypto.randomUUID(), role: "assistant", text: accumulated }]);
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

  return {
    isOpen,
    setIsOpen,
    messages,
    inputValue,
    setInputValue,
    isStreaming,
    streamingText,
    messagesEndRef,
    inputRef,
    handleSend,
  };
}
