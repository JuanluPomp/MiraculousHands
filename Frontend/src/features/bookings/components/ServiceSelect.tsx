import { useEffect, useState } from "react";
import type { UseFormRegister, FieldError } from "react-hook-form";
import { getServices } from "../services/booking.service";
import type { BookingFormValues } from "../schemas/booking.schema";
import type { ServiceEntry } from "@/features/services/types/service.types";

interface ServiceSelectProps {
  register: UseFormRegister<BookingFormValues>;
  error?: FieldError;
}

export const ServiceSelect = ({ register, error }: ServiceSelectProps) => {
  const [services, setServices] = useState<ServiceEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getServices()
      .then(setServices)
      .catch(() => setServices([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="mt-4">
      <label className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
        Servicio de interés *
      </label>
      <select
        {...register("serviceId")}
        defaultValue=""
        disabled={loading}
        className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition"
      >
        <option value="" disabled>
          {loading ? "Cargando servicios…" : "Selecciona un servicio"}
        </option>
        {services.map((s) => (
          <option key={s.id} value={s.id}>
            {s.name}
            {s.price != null ? ` — $${s.price} MXN` : ""}
          </option>
        ))}
      </select>
      {error && <p className="mt-2 text-sm text-destructive">{error.message}</p>}
    </div>
  );
};
