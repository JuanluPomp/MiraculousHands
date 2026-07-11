import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { serviceSchema, type ServiceFormValues } from "../schemas/service.schema";
import type { ServiceEntry, ServiceInput } from "../types/service.types";

interface ServiceFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  editingService: ServiceEntry | null;
  onSubmit: (values: ServiceInput) => Promise<void>;
}

export const ServiceFormDialog = ({ open, onOpenChange, editingService, onSubmit }: ServiceFormDialogProps) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ServiceFormValues>({ resolver: zodResolver(serviceSchema) });

  // Rellenar el formulario con el servicio a editar (o vacío para uno nuevo)
  useEffect(() => {
    if (open) {
      reset({
        name: editingService?.name ?? "",
        category: editingService?.category ?? "",
        description: editingService?.description ?? "",
        tags: editingService?.tags.join(", ") ?? "",
        durationMinutes: editingService?.durationMinutes ?? 60,
        price: editingService?.price ?? undefined,
      });
    }
  }, [open, editingService, reset]);

  const submit = handleSubmit(async (values) => {
    const tags = values.tags
      ? values.tags.split(",").map((t) => t.trim()).filter(Boolean)
      : [];
    await onSubmit({
      name: values.name,
      category: values.category,
      description: values.description,
      tags,
      durationMinutes: values.durationMinutes,
      price: values.price,
    });
    onOpenChange(false);
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{editingService ? "Editar servicio" : "Nuevo servicio"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={submit} className="space-y-4">
          <div>
            <Label htmlFor="name">Nombre</Label>
            <Input id="name" {...register("name")} />
            {errors.name && <p className="mt-1 text-sm text-destructive">{errors.name.message}</p>}
          </div>
          <div>
            <Label htmlFor="category">Categoría</Label>
            <Input id="category" {...register("category")} placeholder="ej. servicios, holístico" />
            {errors.category && <p className="mt-1 text-sm text-destructive">{errors.category.message}</p>}
          </div>
          <div>
            <Label htmlFor="description">Descripción</Label>
            <Textarea id="description" rows={5} {...register("description")} />
            {errors.description && <p className="mt-1 text-sm text-destructive">{errors.description.message}</p>}
          </div>
          <div>
            <Label htmlFor="durationMinutes">Duración (minutos)</Label>
            <Input id="durationMinutes" type="number" {...register("durationMinutes")} />
            {errors.durationMinutes && (
              <p className="mt-1 text-sm text-destructive">{errors.durationMinutes.message}</p>
            )}
          </div>
          <div>
            <Label htmlFor="price">Precio (MXN, opcional — vacío = precio variable)</Label>
            <Input id="price" type="number" {...register("price")} />
            {errors.price && <p className="mt-1 text-sm text-destructive">{errors.price.message}</p>}
          </div>
          <div>
            <Label htmlFor="tags">Tags (separados por coma)</Label>
            <Input id="tags" {...register("tags")} placeholder="ej. reiki, energía, holístico" />
          </div>
          <DialogFooter>
            <Button type="submit" disabled={isSubmitting}>
              {editingService ? "Guardar cambios" : "Crear"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
