import { useState } from "react";
import { DeleteConfirmDialog } from "@/shared/components/DeleteConfirmDialog";
import { BookingsCalendar } from "./BookingsCalendar";
import { BookingEditDialog, type BookingDraft } from "./BookingEditDialog";
import {
  useBookingListAdmin,
  useCreateBookingAdmin,
  useUpdateBooking,
  useDeleteBooking,
} from "../hooks/useBookings";
import { toISODate } from "../lib/calendar";
import type { BookingEntry } from "../types/booking.types";

export const BookingsTab = () => {
  const { data: bookings = [], isLoading } = useBookingListAdmin();
  const createMutation = useCreateBookingAdmin();
  const updateMutation = useUpdateBooking();
  const deleteMutation = useDeleteBooking();

  const [draft, setDraft] = useState<BookingDraft | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deletingBooking, setDeletingBooking] = useState<BookingEntry | null>(null);

  const openCreate = (date: Date, start: number) => {
    setDraft({ mode: "create", date: toISODate(date), start });
    setDialogOpen(true);
  };

  const openEdit = (booking: BookingEntry) => {
    setDraft({ mode: "edit", booking });
    setDialogOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (deletingBooking) {
      await deleteMutation.mutateAsync(deletingBooking.id);
      setDeletingBooking(null);
      setDialogOpen(false);
    }
  };

  const handleReschedule = async (booking: BookingEntry, date: Date, start: number) => {
    const hh = Math.floor(start / 60).toString().padStart(2, "0");
    const mm = (start % 60).toString().padStart(2, "0");
    const preferredDateTime = new Date(`${toISODate(date)}T${hh}:${mm}`).toISOString();
    await updateMutation.mutateAsync({ id: booking.id, input: { preferredDateTime } });
  };

  return (
    <div className="space-y-4">
      {isLoading ? (
        <p className="text-sm text-muted-foreground">Cargando…</p>
      ) : (
        <BookingsCalendar
          bookings={bookings}
          onSlotClick={openCreate}
          onBookingClick={openEdit}
          onBookingReschedule={handleReschedule}
        />
      )}

      <BookingEditDialog
        open={dialogOpen}
        draft={draft}
        onClose={() => setDialogOpen(false)}
        onCreate={async (payload) => {
          await createMutation.mutateAsync(payload);
          setDialogOpen(false);
        }}
        onUpdate={async (id, input) => {
          await updateMutation.mutateAsync({ id, input });
          setDialogOpen(false);
        }}
        onDelete={setDeletingBooking}
      />

      <DeleteConfirmDialog
        open={!!deletingBooking}
        onOpenChange={(open) => !open && setDeletingBooking(null)}
        itemLabel={deletingBooking?.user.name ?? ""}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};
