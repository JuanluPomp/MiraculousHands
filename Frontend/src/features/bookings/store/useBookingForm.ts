import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { bookingSchema, type BookingFormValues } from "../schemas/booking.schema";
import { createBooking } from "../services/booking.service";

// Mismo key que usa el chat widget para persistir la conversación activa
const CONVERSATION_STORAGE_KEY = "mia_conversation_id";

export function useBookingForm() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<BookingFormValues>({ resolver: zodResolver(bookingSchema) });

  const onSubmit = form.handleSubmit(async (values) => {
    setError(null);
    try {
      const preferredDateTime = values.date
        ? new Date(`${values.date}T${values.time || "00:00"}`).toISOString()
        : undefined;

      await createBooking({
        name: values.name,
        phone: values.phone,
        email: values.email,
        serviceId: values.serviceId,
        modality: values.modality,
        preferredDateTime,
        message: values.message || undefined,
        conversationId: localStorage.getItem(CONVERSATION_STORAGE_KEY) ?? undefined,
      });

      setSubmitted(true);
      form.reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo enviar la solicitud");
    }
  });

  return {
    form,
    onSubmit,
    submitted,
    resetSubmitted: () => setSubmitted(false),
    error,
  };
}
