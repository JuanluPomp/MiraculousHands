import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { knowledgeBaseSchema, type KnowledgeBaseFormValues } from "../schemas/knowledgeBase.schema";
import type { KnowledgeBaseEntry, KnowledgeBaseInput } from "../types/knowledgeBase.types";

interface KnowledgeBaseFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  editingEntry: KnowledgeBaseEntry | null;
  onSubmit: (values: KnowledgeBaseInput) => Promise<void>;
}

export const KnowledgeBaseFormDialog = ({
  open,
  onOpenChange,
  editingEntry,
  onSubmit,
}: KnowledgeBaseFormDialogProps) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<KnowledgeBaseFormValues>({ resolver: zodResolver(knowledgeBaseSchema) });

  // Rellenar el formulario con la entrada a editar (o vacío para una nueva)
  useEffect(() => {
    if (open) {
      reset({
        category: editingEntry?.category ?? "",
        title: editingEntry?.title ?? "",
        content: editingEntry?.content ?? "",
        tags: editingEntry?.tags.join(", ") ?? "",
      });
    }
  }, [open, editingEntry, reset]);

  const submit = handleSubmit(async (values) => {
    const tags = values.tags
      ? values.tags.split(",").map((t) => t.trim()).filter(Boolean)
      : [];
    await onSubmit({ category: values.category, title: values.title, content: values.content, tags });
    onOpenChange(false);
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{editingEntry ? "Editar entrada" : "Nueva entrada"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={submit} className="space-y-4">
          <div>
            <Label htmlFor="category">Categoría</Label>
            <Input id="category" {...register("category")} />
            {errors.category && <p className="mt-1 text-sm text-destructive">{errors.category.message}</p>}
          </div>
          <div>
            <Label htmlFor="title">Título</Label>
            <Input id="title" {...register("title")} />
            {errors.title && <p className="mt-1 text-sm text-destructive">{errors.title.message}</p>}
          </div>
          <div>
            <Label htmlFor="content">Contenido</Label>
            <Textarea id="content" rows={5} {...register("content")} />
            {errors.content && <p className="mt-1 text-sm text-destructive">{errors.content.message}</p>}
          </div>
          <div>
            <Label htmlFor="tags">Tags (separados por coma)</Label>
            <Input id="tags" {...register("tags")} placeholder="ej. reiki, energía, holístico" />
          </div>
          <DialogFooter>
            <Button type="submit" disabled={isSubmitting}>
              {editingEntry ? "Guardar cambios" : "Crear"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
