import { Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { ServiceEntry } from "../types/service.types";

interface ServiceTableProps {
  services: ServiceEntry[];
  onEdit: (service: ServiceEntry) => void;
  onDelete: (service: ServiceEntry) => void;
}

export const ServiceTable = ({ services, onEdit, onDelete }: ServiceTableProps) => (
  <Table>
    <TableHeader>
      <TableRow>
        <TableHead>Nombre</TableHead>
        <TableHead>Categoría</TableHead>
        <TableHead>Duración</TableHead>
        <TableHead>Precio</TableHead>
        <TableHead>Activo</TableHead>
        <TableHead className="text-right">Acciones</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      {services.map((service) => (
        <TableRow key={service.id}>
          <TableCell>{service.name}</TableCell>
          <TableCell className="capitalize">{service.category}</TableCell>
          <TableCell>{service.durationMinutes} min</TableCell>
          <TableCell>{service.price != null ? `$${service.price} MXN` : "Variable"}</TableCell>
          <TableCell>{service.isActive ? "Sí" : "No"}</TableCell>
          <TableCell className="space-x-1 text-right">
            <Button variant="ghost" size="icon" aria-label="Editar" onClick={() => onEdit(service)}>
              <Pencil className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" aria-label="Eliminar" onClick={() => onDelete(service)}>
              <Trash2 className="h-4 w-4" />
            </Button>
          </TableCell>
        </TableRow>
      ))}
      {services.length === 0 && (
        <TableRow>
          <TableCell colSpan={6} className="py-8 text-center text-muted-foreground">
            No hay servicios todavía.
          </TableCell>
        </TableRow>
      )}
    </TableBody>
  </Table>
);
