import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DeleteConfirmDialog } from "@/shared/components/DeleteConfirmDialog";
import { KnowledgeBaseTable } from "./KnowledgeBaseTable";
import { KnowledgeBaseFormDialog } from "./KnowledgeBaseFormDialog";
import {
  useKnowledgeBaseList,
  useCreateKnowledgeBase,
  useUpdateKnowledgeBase,
  useDeleteKnowledgeBase,
} from "../hooks/useKnowledgeBase";
import type { KnowledgeBaseEntry, KnowledgeBaseInput } from "../types/knowledgeBase.types";

export const KnowledgeBaseTab = () => {
  const { data: entries = [], isLoading } = useKnowledgeBaseList();
  const createMutation = useCreateKnowledgeBase();
  const updateMutation = useUpdateKnowledgeBase();
  const deleteMutation = useDeleteKnowledgeBase();

  const [formOpen, setFormOpen] = useState(false);
  const [editingEntry, setEditingEntry] = useState<KnowledgeBaseEntry | null>(null);
  const [deletingEntry, setDeletingEntry] = useState<KnowledgeBaseEntry | null>(null);

  const handleCreate = () => {
    setEditingEntry(null);
    setFormOpen(true);
  };

  const handleEdit = (entry: KnowledgeBaseEntry) => {
    setEditingEntry(entry);
    setFormOpen(true);
  };

  const handleFormSubmit = async (values: KnowledgeBaseInput) => {
    if (editingEntry) {
      await updateMutation.mutateAsync({ id: editingEntry.id, input: values });
    } else {
      await createMutation.mutateAsync(values);
    }
  };

  const handleConfirmDelete = async () => {
    if (deletingEntry) {
      await deleteMutation.mutateAsync(deletingEntry.id);
      setDeletingEntry(null);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button onClick={handleCreate}>
          <Plus className="mr-2 h-4 w-4" />
          Nueva entrada
        </Button>
      </div>

      {isLoading ? (
        <p className="text-sm text-muted-foreground">Cargando…</p>
      ) : (
        <KnowledgeBaseTable entries={entries} onEdit={handleEdit} onDelete={setDeletingEntry} />
      )}

      <KnowledgeBaseFormDialog
        open={formOpen}
        onOpenChange={setFormOpen}
        editingEntry={editingEntry}
        onSubmit={handleFormSubmit}
      />

      <DeleteConfirmDialog
        open={!!deletingEntry}
        onOpenChange={(open) => !open && setDeletingEntry(null)}
        itemLabel={deletingEntry?.title ?? ""}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};
