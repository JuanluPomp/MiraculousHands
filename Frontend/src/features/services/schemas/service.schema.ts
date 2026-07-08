import { z } from "zod";

export const serviceSchema = z.object({
  name: z.string().min(1, "El nombre es requerido"),
  category: z.string().min(1, "La categoría es requerida"),
  description: z.string().min(1, "La descripción es requerida"),
  tags: z.string().optional(),
  durationMinutes: z.coerce.number().int().positive("La duración debe ser un número positivo"),
});

export type ServiceFormValues = z.infer<typeof serviceSchema>;
