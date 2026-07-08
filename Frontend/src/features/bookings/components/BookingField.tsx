import type { UseFormRegisterReturn } from "react-hook-form";

interface BookingFieldProps {
  label: string;
  type: string;
  placeholder?: string;
  registration: UseFormRegisterReturn;
  error?: string;
}

export const BookingField = ({ label, type, placeholder, registration, error }: BookingFieldProps) => (
  <div>
    <label
      htmlFor={registration.name}
      className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2"
    >
      {label}
    </label>
    <input
      id={registration.name}
      type={type}
      placeholder={placeholder}
      className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition"
      {...registration}
    />
    {error && <p className="mt-2 text-sm text-destructive">{error}</p>}
  </div>
);
