import { Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { KnowledgeBaseEntry } from "../types/knowledgeBase.types";

interface KnowledgeBaseTableProps {
  entries: KnowledgeBaseEntry[];
  onEdit: (entry: KnowledgeBaseEntry) => void;
  onDelete: (entry: KnowledgeBaseEntry) => void;
}

export const KnowledgeBaseTable = ({ entries, onEdit, onDelete }: KnowledgeBaseTableProps) => (
  <Table>
    <TableHeader>
      <TableRow>
        <TableHead>Categoría</TableHead>
        <TableHead>Título</TableHead>
        <TableHead>Tags</TableHead>
        <TableHead>Activo</TableHead>
        <TableHead className="text-right">Acciones</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      {entries.map((entry) => (
        <TableRow key={entry.id}>
          <TableCell className="capitalize">{entry.category}</TableCell>
          <TableCell>{entry.title}</TableCell>
          <TableCell className="text-xs text-muted-foreground">{entry.tags.join(", ")}</TableCell>
          <TableCell>{entry.isActive ? "Sí" : "No"}</TableCell>
          <TableCell className="space-x-1 text-right">
            <Button variant="ghost" size="icon" aria-label="Editar" onClick={() => onEdit(entry)}>
              <Pencil className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" aria-label="Eliminar" onClick={() => onDelete(entry)}>
              <Trash2 className="h-4 w-4" />
            </Button>
          </TableCell>
        </TableRow>
      ))}
      {entries.length === 0 && (
        <TableRow>
          <TableCell colSpan={5} className="py-8 text-center text-muted-foreground">
            No hay entradas todavía.
          </TableCell>
        </TableRow>
      )}
    </TableBody>
  </Table>
);
