import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Trash2 } from "lucide-react";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { BookingField } from "./BookingField";
import { ServiceSelect } from "./ServiceSelect";
import { ModalityToggle } from "./ModalityToggle";
import { bookingSchema, type BookingFormValues } from "../schemas/booking.schema";
import { toLocalDateInputValue, toLocalTimeInputValue, minutesToLabel } from "../lib/calendar";
import type { BookingEntry, BookingPayload, BookingStatus, UpdateBookingInput } from "../types/booking.types";

export type BookingDraft =
  | { mode: "create"; date: string; start: number }
  | { mode: "edit"; booking: BookingEntry };

const STATUS_OPTIONS: { value: BookingStatus; label: string }[] = [
  { value: "pending", label: "Pendiente" },
  { value: "confirmed", label: "Confirmada" },
  { value: "cancelled", label: "Cancelada" },
];

const MODALITY_LABEL: Record<"clinica" | "domicilio", string> = {
  clinica: "En clínica",
  domicilio: "A domicilio",
};

interface BookingEditDialogProps {
  open: boolean;
  draft: BookingDraft | null;
  onClose: () => void;
  onCreate: (payload: BookingPayload) => Promise<void>;
  onUpdate: (id: string, input: UpdateBookingInput) => Promise<void>;
  onDelete: (booking: BookingEntry) => void;
}

export const BookingEditDialog = ({ open, draft, onClose, onCreate, onUpdate, onDelete }: BookingEditDialogProps) => {
  const createForm = useForm<BookingFormValues>({ resolver: zodResolver(bookingSchema) });
  const [status, setStatus] = useState<BookingStatus>("pending");
  const [editDate, setEditDate] = useState("");
  const [editTime, setEditTime] = useState("");
  const [editMessage, setEditMessage] = useState("");

  // Precargar el formulario según el modo (crear con fecha/hora del slot, o editar con los datos de la reserva)
  useEffect(() => {
    if (!draft) return;
    if (draft.mode === "create") {
      createForm.reset({
        name: "",
        phone: "",
        email: "",
        serviceId: "",
        date: draft.date,
        time: minutesToInputTime(draft.start),
        message: "",
      });
    } else {
      const preferred = new Date(draft.booking.preferredDateTime);
      setStatus(draft.booking.status);
      setEditDate(toLocalDateInputValue(preferred));
      setEditTime(toLocalTimeInputValue(preferred));
      setEditMessage(draft.booking.message ?? "");
    }
  }, [draft]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!open || !draft) return null;

  const isCreate = draft.mode === "create";

  const submitCreate = createForm.handleSubmit(async (values) => {
    const preferredDateTime = new Date(`${values.date}T${values.time}`).toISOString();
    await onCreate({
      name: values.name,
      phone: values.phone,
      email: values.email,
      serviceId: values.serviceId,
      modality: values.modality,
      preferredDateTime,
      message: values.message || undefined,
    });
  });

  const submitEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (draft.mode !== "edit") return;
    const preferredDateTime = new Date(`${editDate}T${editTime}`).toISOString();
    await onUpdate(draft.booking.id, { status, preferredDateTime, message: editMessage || undefined });
  };

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{isCreate ? "Nueva reserva" : "Editar reserva"}</DialogTitle>
        </DialogHeader>

        {isCreate ? (
          <form onSubmit={submitCreate} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <BookingField
                label="Nombre completo *"
                type="text"
                placeholder="Nombre del cliente"
                registration={createForm.register("name")}
                error={createForm.formState.errors.name?.message}
              />
              <BookingField
                label="Teléfono *"
                type="tel"
                placeholder="+52 555 000 0000"
                registration={createForm.register("phone")}
                error={createForm.formState.errors.phone?.message}
              />
            </div>
            <BookingField
              label="Correo electrónico *"
              type="email"
              placeholder="cliente@ejemplo.com"
              registration={createForm.register("email")}
              error={createForm.formState.errors.email?.message}
            />
            <ServiceSelect register={createForm.register} error={createForm.formState.errors.serviceId} />
            <ModalityToggle register={createForm.register} error={createForm.formState.errors.modality} />
            <div className="grid grid-cols-2 gap-4">
              <BookingField
                label="Fecha *"
                type="date"
                registration={createForm.register("date")}
                error={createForm.formState.errors.date?.message}
              />
              <BookingField
                label="Hora *"
                type="time"
                registration={createForm.register("time")}
                error={createForm.formState.errors.time?.message}
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">Notas</label>
              <textarea
                {...createForm.register("message")}
                rows={2}
                placeholder="Preferencias, alergias, etc."
                className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition resize-none"
              />
            </div>
            <DialogFooter>
              <Button type="submit" disabled={createForm.formState.isSubmitting}>
                Crear reserva
              </Button>
            </DialogFooter>
          </form>
        ) : (
          <form onSubmit={submitEdit} className="space-y-4">
            <div className="rounded-xl border border-border bg-muted/30 p-4 space-y-1 text-sm">
              <p className="font-medium text-foreground">{draft.booking.user.name}</p>
              <p className="text-muted-foreground">
                {draft.booking.user.phone} · {draft.booking.user.email}
              </p>
              <p className="text-muted-foreground">
                {draft.booking.service.name} · {draft.booking.service.durationMinutes} min ·{" "}
                {MODALITY_LABEL[draft.booking.modality]}
              </p>
            </div>

            <div>
              <Label htmlFor="status">Estado</Label>
              <Select value={status} onValueChange={(v) => setStatus(v as BookingStatus)}>
                <SelectTrigger id="status">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {STATUS_OPTIONS.map((s) => (
                    <SelectItem key={s.value} value={s.value}>
                      {s.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label htmlFor="editDate">Fecha</Label>
                <input
                  id="editDate"
                  type="date"
                  value={editDate}
                  onChange={(e) => setEditDate(e.target.value)}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>
              <div>
                <Label htmlFor="editTime">Hora</Label>
                <input
                  id="editTime"
                  type="time"
                  value={editTime}
                  onChange={(e) => setEditTime(e.target.value)}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="editMessage">Notas</Label>
              <Textarea
                id="editMessage"
                rows={3}
                value={editMessage}
                onChange={(e) => setEditMessage(e.target.value)}
              />
            </div>

            <DialogFooter className="sm:justify-between">
              <Button
                type="button"
                variant="ghost"
                onClick={() => onDelete(draft.booking)}
                className="text-destructive hover:bg-destructive/10 hover:text-destructive"
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Eliminar
              </Button>
              <Button type="submit">Guardar cambios</Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
};

function minutesToInputTime(mins: number): string {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}`;
}
