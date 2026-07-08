import { MessageCircle, X } from "lucide-react";

interface ChatToggleButtonProps {
  isOpen: boolean;
  onToggle: () => void;
}

export const ChatToggleButton = ({ isOpen, onToggle }: ChatToggleButtonProps) => (
  <button
    onClick={onToggle}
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
);
