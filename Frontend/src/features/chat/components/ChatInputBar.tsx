import { forwardRef } from "react";
import { Send } from "lucide-react";

interface ChatInputBarProps {
  value: string;
  onChange: (value: string) => void;
  onSend: () => void;
  disabled: boolean;
}

export const ChatInputBar = forwardRef<HTMLInputElement, ChatInputBarProps>(
  ({ value, onChange, onSend, disabled }, inputRef) => (
    <div className="border-t border-border bg-background px-4 py-3 flex items-center gap-2">
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && onSend()}
        placeholder="Escribe tu mensaje…"
        aria-label="Escribe un mensaje a Mia"
        className="flex-1 rounded-full border border-input bg-[hsl(var(--cream)/0.5)] px-4 py-2.5 text-sm focus:outline-none focus:border-[hsl(var(--gold))] focus:ring-2 focus:ring-[hsl(var(--gold)/0.2)] transition placeholder:text-muted-foreground/50"
      />
      <button
        onClick={onSend}
        disabled={disabled}
        aria-label="Enviar mensaje"
        className="btn-shimmer flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full disabled:opacity-40 disabled:pointer-events-none hover:-translate-y-0.5 active:scale-95 transition-all"
        style={{ background: "var(--gradient-gold)", boxShadow: "var(--shadow-gold)" }}
      >
        <Send className="h-4 w-4 text-charcoal" />
      </button>
    </div>
  )
);
ChatInputBar.displayName = "ChatInputBar";
