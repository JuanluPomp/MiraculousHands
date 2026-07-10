import { z } from "zod";

export const bookingSchema = z.object({
  name: z.string().min(1, "El nombre es requerido"),
  phone: z.string().regex(/^[0-9+\-\s()]{7,20}$/, "Ingresa un teléfono válido"),
  email: z.string().email("Ingresa un correo válido"),
  serviceId: z.string().min(1, "Selecciona un servicio"),
  modality: z.enum(["clinica", "domicilio"], {
    errorMap: () => ({ message: "Selecciona una modalidad" }),
  }),
  date: z.string().min(1, "Selecciona una fecha"),
  time: z.string().min(1, "Selecciona una hora"),
  message: z.string().optional(),
});

export type BookingFormValues = z.infer<typeof bookingSchema>;
