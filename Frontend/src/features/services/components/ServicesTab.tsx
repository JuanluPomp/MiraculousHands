import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DeleteConfirmDialog } from "@/shared/components/DeleteConfirmDialog";
import { ServiceTable } from "./ServiceTable";
import { ServiceFormDialog } from "./ServiceFormDialog";
import { useServiceListAdmin, useCreateService, useUpdateService, useDeleteService } from "../hooks/useServices";
import type { ServiceEntry, ServiceInput } from "../types/service.types";

export const ServicesTab = () => {
  const { data: services = [], isLoading } = useServiceListAdmin();
  const createMutation = useCreateService();
  const updateMutation = useUpdateService();
  const deleteMutation = useDeleteService();

  const [formOpen, setFormOpen] = useState(false);
  const [editingService, setEditingService] = useState<ServiceEntry | null>(null);
  const [deletingService, setDeletingService] = useState<ServiceEntry | null>(null);

  const handleCreate = () => {
    setEditingService(null);
    setFormOpen(true);
  };

  const handleEdit = (service: ServiceEntry) => {
    setEditingService(service);
    setFormOpen(true);
  };

  const handleFormSubmit = async (values: ServiceInput) => {
    if (editingService) {
      await updateMutation.mutateAsync({ id: editingService.id, input: values });
    } else {
      await createMutation.mutateAsync(values);
    }
  };

  const handleConfirmDelete = async () => {
    if (deletingService) {
      await deleteMutation.mutateAsync(deletingService.id);
      setDeletingService(null);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button onClick={handleCreate}>
          <Plus className="mr-2 h-4 w-4" />
          Nuevo servicio
        </Button>
      </div>

      {isLoading ? (
        <p className="text-sm text-muted-foreground">Cargando…</p>
      ) : (
        <ServiceTable services={services} onEdit={handleEdit} onDelete={setDeletingService} />
      )}

      <ServiceFormDialog
        open={formOpen}
        onOpenChange={setFormOpen}
        editingService={editingService}
        onSubmit={handleFormSubmit}
      />

      <DeleteConfirmDialog
        open={!!deletingService}
        onOpenChange={(open) => !open && setDeletingService(null)}
        itemLabel={deletingService?.name ?? ""}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};
