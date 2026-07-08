import { Sparkles } from "lucide-react";
import type { Message } from "../types/chat.types";

interface ChatMessageBubbleProps {
  message: Message;
}

export const ChatMessageBubble = ({ message }: ChatMessageBubbleProps) => (
  <div
    className={`flex items-end gap-2 ${message.role === "user" ? "flex-row-reverse" : ""}`}
    style={{ animation: "msgIn 0.35s var(--ease-luxe) both" }}
  >
    {message.role === "assistant" && (
      <div className="flex-shrink-0 h-7 w-7 rounded-full flex items-center justify-center border border-sage/30 bg-gradient-to-br from-[hsl(var(--sage-soft))] to-[hsl(var(--sage)/0.55)]">
        <Sparkles className="h-3 w-3 text-[hsl(var(--sage-deep))]" />
      </div>
    )}
    <div
      className={`max-w-[78%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
        message.role === "user"
          ? "rounded-br-[4px] text-charcoal"
          : "rounded-bl-[4px] bg-background border border-border text-foreground"
      }`}
      style={message.role === "user" ? { background: "var(--gradient-gold)" } : {}}
    >
      {message.text}
    </div>
  </div>
);
