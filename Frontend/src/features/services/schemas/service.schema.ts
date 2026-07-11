import { z } from "zod";

export const serviceSchema = z.object({
  name: z.string().min(1, "El nombre es requerido"),
  category: z.string().min(1, "La categoría es requerida"),
  description: z.string().min(1, "La descripción es requerida"),
  tags: z.string().optional(),
  durationMinutes: z.coerce.number().int().positive("La duración debe ser un número positivo"),
  price: z.preprocess(
    (val) => (val === "" ? undefined : val),
    z.coerce.number().int().positive("El precio debe ser un número positivo").optional()
  ),
});

export type ServiceFormValues = z.infer<typeof serviceSchema>;
