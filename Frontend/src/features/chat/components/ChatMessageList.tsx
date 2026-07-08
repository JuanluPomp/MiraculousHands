import { forwardRef } from "react";
import { Sparkles } from "lucide-react";
import type { Message } from "../types/chat.types";
import { ChatMessageBubble } from "./ChatMessageBubble";

interface ChatMessageListProps {
  messages: Message[];
  isStreaming: boolean;
  streamingText: string;
}

export const ChatMessageList = forwardRef<HTMLDivElement, ChatMessageListProps>(
  ({ messages, isStreaming, streamingText }, messagesEndRef) => (
    <div
      aria-live="polite"
      aria-atomic="false"
      className="h-[340px] overflow-y-auto px-4 py-5 space-y-3 scroll-smooth"
      style={{ background: "hsl(var(--cream) / 0.45)" }}
    >
      {messages.map((msg) => (
        <ChatMessageBubble key={msg.id} message={msg} />
      ))}

      {/* Respuesta en streaming — texto aparece token a token */}
      {isStreaming && (
        <div className="flex items-end gap-2" style={{ animation: "msgIn 0.35s var(--ease-luxe) both" }}>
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
  )
);
ChatMessageList.displayName = "ChatMessageList";
