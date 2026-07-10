import { Send } from "lucide-react";
import { useBookingForm } from "../store/useBookingForm";
import { BookingField } from "./BookingField";
import { ServiceSelect } from "./ServiceSelect";
import { ModalityToggle } from "./ModalityToggle";
import { BookingSuccess } from "./BookingSuccess";

export const BookingForm = () => {
  const { form, onSubmit, submitted, resetSubmitted, error } = useBookingForm();
  const {
    register,
    formState: { errors, isSubmitting },
  } = form;

  return (
    <div className="relative reveal">
      <div className="absolute -inset-4 rounded-[2rem] bg-gradient-gold opacity-15 blur-2xl" />
      <form
        onSubmit={onSubmit}
        noValidate
        className="relative rounded-3xl bg-background border border-border p-8 sm:p-10 shadow-elegant"
      >
        {submitted ? (
          <BookingSuccess onReset={resetSubmitted} />
        ) : (
          <>
            <h3 className="font-serif text-2xl sm:text-3xl mb-6 text-charcoal">Solicita tu cita</h3>

            <div className="grid sm:grid-cols-2 gap-4">
              <BookingField
                label="Nombre completo *"
                type="text"
                placeholder="Tu nombre"
                registration={register("name")}
                error={errors.name?.message}
              />
              <BookingField
                label="Teléfono *"
                type="tel"
                placeholder="+52 555 000 0000"
                registration={register("phone")}
                error={errors.phone?.message}
              />
            </div>

            <div className="mt-4">
              <BookingField
                label="Correo electrónico *"
                type="email"
                placeholder="tucorreo@ejemplo.com"
                registration={register("email")}
                error={errors.email?.message}
              />
            </div>

            <ServiceSelect register={register} error={errors.serviceId} />

            <ModalityToggle register={register} error={errors.modality} />

            <div className="mt-4 grid grid-cols-2 gap-4">
              <BookingField
                label="Fecha *"
                type="date"
                registration={register("date")}
                error={errors.date?.message}
              />
              <BookingField
                label="Hora *"
                type="time"
                registration={register("time")}
                error={errors.time?.message}
              />
            </div>

            <div className="mt-4">
              <label className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
                Mensaje
              </label>
              <textarea
                {...register("message")}
                rows={3}
                placeholder="Cuéntanos brevemente cómo podemos ayudarte"
                className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition resize-none"
              />
            </div>

            {error && (
              <p role="alert" className="mt-4 text-sm text-destructive">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-shimmer mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-gold px-6 py-4 text-sm font-medium text-charcoal shadow-gold hover:shadow-elegant transition-all hover:-translate-y-0.5 disabled:opacity-50 disabled:pointer-events-none"
            >
              <Send className="h-4 w-4" />
              {isSubmitting ? "Enviando…" : "Enviar solicitud"}
            </button>

            <p className="mt-4 text-xs text-muted-foreground text-center">
              Tu información se mantiene privada y segura.
            </p>
          </>
        )}
      </form>
    </div>
  );
};
