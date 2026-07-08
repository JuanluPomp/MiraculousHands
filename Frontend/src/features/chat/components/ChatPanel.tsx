import type { RefObject } from "react";
import { Sparkles, X } from "lucide-react";
import type { Message } from "../types/chat.types";
import { ChatMessageList } from "./ChatMessageList";
import { ChatInputBar } from "./ChatInputBar";

interface ChatPanelProps {
  onClose: () => void;
  messages: Message[];
  isStreaming: boolean;
  streamingText: string;
  inputValue: string;
  onInputChange: (value: string) => void;
  onSend: () => void;
  messagesEndRef: RefObject<HTMLDivElement>;
  inputRef: RefObject<HTMLInputElement>;
}

export const ChatPanel = ({
  onClose,
  messages,
  isStreaming,
  streamingText,
  inputValue,
  onInputChange,
  onSend,
  messagesEndRef,
  inputRef,
}: ChatPanelProps) => (
  <div
    role="dialog"
    aria-label="Asistente virtual Manos Milagrosas"
    className="w-[calc(100vw-3rem)] sm:w-[380px] rounded-3xl bg-background border border-border overflow-hidden"
    style={{
      boxShadow: "0 24px 80px -16px hsl(0 0% 16% / 0.18), 0 8px 32px -8px hsl(34 42% 52% / 0.12)",
      animation: "chatPanelIn 0.45s var(--ease-luxe) both",
    }}
  >
    {/* Header */}
    <div className="px-5 py-4 flex items-center gap-3" style={{ background: "var(--gradient-dark)" }}>
      <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-gold/15 border border-gold/25">
        <Sparkles className="h-[18px] w-[18px] text-gold" />
      </div>

      <div className="flex-1 min-w-0">
        <p className="font-serif text-sm leading-none text-white mb-[5px]">Mia — Asistente Virtual</p>
        <p className="text-[11px] text-sage/70 flex items-center gap-1.5">
          <span className="inline-block h-[6px] w-[6px] rounded-full bg-sage animate-pulse" />
          Manos Milagrosas
        </p>
      </div>

      <button
        onClick={onClose}
        aria-label="Cerrar chat"
        className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white/70 hover:text-white transition-colors"
      >
        <X className="h-4 w-4" />
      </button>
    </div>

    <ChatMessageList ref={messagesEndRef} messages={messages} isStreaming={isStreaming} streamingText={streamingText} />

    <ChatInputBar
      ref={inputRef}
      value={inputValue}
      onChange={onInputChange}
      onSend={onSend}
      disabled={!inputValue.trim() || isStreaming}
    />
  </div>
);
