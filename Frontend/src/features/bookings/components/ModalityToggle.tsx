import type { UseFormRegister, FieldError } from "react-hook-form";
import type { BookingFormValues } from "../schemas/booking.schema";

const MODALITIES = [
  { value: "clinica", label: "Clínica" },
  { value: "domicilio", label: "Domicilio" },
] as const;

interface ModalityToggleProps {
  register: UseFormRegister<BookingFormValues>;
  error?: FieldError;
}

export const ModalityToggle = ({ register, error }: ModalityToggleProps) => (
  <fieldset className="mt-4">
    <legend className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">Modalidad *</legend>
    <div className="grid grid-cols-2 gap-3">
      {MODALITIES.map((m) => (
        <label
          key={m.value}
          className="flex items-center gap-3 rounded-xl border border-input px-4 py-3 cursor-pointer hover:border-gold transition has-[:checked]:border-gold has-[:checked]:bg-cream"
        >
          <input type="radio" value={m.value} {...register("modality")} className="accent-gold" />
          <span className="text-sm font-medium">{m.label}</span>
        </label>
      ))}
    </div>
    {error && <p className="mt-2 text-sm text-destructive">{error.message}</p>}
  </fieldset>
);
