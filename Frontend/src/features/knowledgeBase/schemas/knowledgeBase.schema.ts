import { z } from "zod";

export const knowledgeBaseSchema = z.object({
  category: z.string().min(1, "La categoría es requerida"),
  title: z.string().min(1, "El título es requerido"),
  content: z.string().min(1, "El contenido es requerido"),
  tags: z.string().optional(),
});

export type KnowledgeBaseFormValues = z.infer<typeof knowledgeBaseSchema>;
