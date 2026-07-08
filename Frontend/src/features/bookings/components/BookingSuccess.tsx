import { Check } from "lucide-react";

interface BookingSuccessProps {
  onReset: () => void;
}

export const BookingSuccess = ({ onReset }: BookingSuccessProps) => (
  <div className="py-10 text-center">
    <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-gold">
      <Check className="h-8 w-8 text-charcoal" />
    </div>
    <h3 className="font-serif text-3xl mb-2">¡Gracias por agendar!</h3>
    <p className="text-muted-foreground max-w-xs mx-auto">
      Hemos recibido tu solicitud. Un especialista de Manos Milagrosas te contactará muy pronto.
    </p>
    <button
      type="button"
      onClick={onReset}
      className="mt-6 text-sm text-gold-deep underline underline-offset-4 hover:text-gold"
    >
      Enviar otra solicitud
    </button>
  </div>
);
