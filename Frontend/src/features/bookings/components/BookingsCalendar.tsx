import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  DAY_START,
  DAY_END,
  SLOT,
  ROW_HEIGHT,
  addDays,
  startOfWeek,
  toISODate,
  minutesToLabel,
} from "../lib/calendar";
import type { BookingEntry, BookingStatus } from "../types/booking.types";

type ViewMode = "day" | "week";

const SLOTS = Array.from({ length: (DAY_END - DAY_START) / SLOT }, (_, i) => DAY_START + i * SLOT);
const WEEKDAY_FMT = new Intl.DateTimeFormat("es-MX", { weekday: "short" });
const DAY_LABEL_FMT = new Intl.DateTimeFormat("es-MX", { weekday: "long", day: "numeric", month: "long" });

const STATUS_STYLE: Record<BookingStatus, { border: string; bg: string; text: string }> = {
  pending: { border: "border-l-gold", bg: "bg-gold/10", text: "text-charcoal" },
  confirmed: { border: "border-l-sage-deep", bg: "bg-sage-soft", text: "text-charcoal" },
  cancelled: { border: "border-l-muted-foreground", bg: "bg-muted", text: "text-muted-foreground line-through" },
};

const LEGEND: { status: BookingStatus; label: string; dot: string }[] = [
  { status: "pending", label: "Pendiente", dot: "bg-gold" },
  { status: "confirmed", label: "Confirmada", dot: "bg-sage-deep" },
  { status: "cancelled", label: "Cancelada", dot: "bg-muted-foreground" },
];

interface BookingsCalendarProps {
  bookings: BookingEntry[];
  onSlotClick: (date: Date, start: number) => void;
  onBookingClick: (booking: BookingEntry) => void;
  onBookingReschedule: (booking: BookingEntry, date: Date, start: number) => void;
}

export const BookingsCalendar = ({
  bookings,
  onSlotClick,
  onBookingClick,
  onBookingReschedule,
}: BookingsCalendarProps) => {
  const [viewMode, setViewMode] = useState<ViewMode>("week");
  const [currentDate, setCurrentDate] = useState(() => new Date());
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [dragOverInfo, setDragOverInfo] = useState<{ iso: string; slot: number } | null>(null);

  const draggedBooking = useMemo(() => bookings.find((b) => b.id === draggedId) ?? null, [bookings, draggedId]);
  const dragSpan = draggedBooking?.service.durationMinutes ?? SLOT;

  const todayIso = toISODate(new Date());

  const days = useMemo(() => {
    if (viewMode === "day") return [currentDate];
    const weekStart = startOfWeek(currentDate);
    return Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));
  }, [viewMode, currentDate]);

  const rangeLabel = useMemo(() => {
    if (viewMode === "day") {
      const label = DAY_LABEL_FMT.format(currentDate);
      return label.charAt(0).toUpperCase() + label.slice(1);
    }
    const weekStart = startOfWeek(currentDate);
    const end = addDays(weekStart, 6);
    const startFmt = new Intl.DateTimeFormat("es-MX", { month: "short", day: "numeric" }).format(weekStart);
    const endFmt = new Intl.DateTimeFormat("es-MX", { month: "short", day: "numeric", year: "numeric" }).format(end);
    return `${startFmt} – ${endFmt}`;
  }, [viewMode, currentDate]);

  const visibleBookings = useMemo(() => {
    const set = new Set(days.map(toISODate));
    return bookings.filter((b) => set.has(toISODate(new Date(b.preferredDateTime))));
  }, [bookings, days]);

  const goPrev = () => setCurrentDate((d) => addDays(d, viewMode === "day" ? -1 : -7));
  const goNext = () => setCurrentDate((d) => addDays(d, viewMode === "day" ? 1 : 7));
  const goToday = () => setCurrentDate(new Date());

  const gridColsClass = viewMode === "day" ? "grid-cols-[64px_1fr]" : "grid-cols-[64px_repeat(7,1fr)]";

  const handleDrop = (day: Date, slot: number) => (e: React.DragEvent) => {
    e.preventDefault();
    setDragOverInfo(null);
    const id = e.dataTransfer.getData("text/plain");
    const booking = bookings.find((b) => b.id === id);
    if (booking) onBookingReschedule(booking, day, slot);
  };

  return (
    <div>
      <div className="flex flex-col gap-4 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="eyebrow">Agenda</span>
          <h2 className="heading-display mt-2 text-2xl sm:text-3xl text-charcoal">
            <span className="italic text-sage-deep">Reservas</span> {viewMode === "day" ? "del día" : "de la semana"}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center rounded-lg border border-border bg-background p-0.5">
            <button
              onClick={() => setViewMode("day")}
              className={`rounded-md px-3 py-1 text-sm font-medium transition-colors ${
                viewMode === "day" ? "bg-gradient-gold text-charcoal" : "text-muted-foreground hover:text-gold-deep"
              }`}
            >
              Día
            </button>
            <button
              onClick={() => setViewMode("week")}
              className={`rounded-md px-3 py-1 text-sm font-medium transition-colors ${
                viewMode === "week" ? "bg-gradient-gold text-charcoal" : "text-muted-foreground hover:text-gold-deep"
              }`}
            >
              Semana
            </button>
          </div>

          <div className="flex items-center rounded-lg border border-border bg-background p-0.5">
            <button
              onClick={goPrev}
              className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-cream hover:text-gold-deep"
              aria-label={viewMode === "day" ? "Día anterior" : "Semana anterior"}
            >
              <ChevronLeft className="size-4" />
            </button>
            <button onClick={goToday} className="px-2 text-sm font-medium text-charcoal">
              Hoy
            </button>
            <button
              onClick={goNext}
              className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-cream hover:text-gold-deep"
              aria-label={viewMode === "day" ? "Día siguiente" : "Semana siguiente"}
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
          <span className="text-sm font-medium text-charcoal">{rangeLabel}</span>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pb-4">
        {LEGEND.map((l) => (
          <div key={l.status} className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <span className={`size-2.5 rounded-full ${l.dot}`} />
            {l.label}
          </div>
        ))}
      </div>

      <div className="overflow-x-auto rounded-2xl border border-charcoal/20 bg-cream-deep/60 shadow-sm">
        <div className="min-w-[720px]">
          <div className={`grid ${gridColsClass} border-b border-charcoal/20 bg-cream-deep/95`}>
            <div className="border-r border-charcoal/20" />
            {days.map((day) => {
              const iso = toISODate(day);
              const isToday = iso === todayIso;
              return (
                <div
                  key={iso}
                  className="flex flex-col items-center gap-0.5 border-r border-charcoal/20 py-3 last:border-r-0"
                >
                  <span className="text-xs uppercase tracking-wide text-muted-foreground">{WEEKDAY_FMT.format(day)}</span>
                  <span
                    className={`flex size-8 items-center justify-center rounded-full text-sm font-medium ${
                      isToday ? "bg-gradient-gold text-charcoal" : "text-charcoal"
                    }`}
                  >
                    {day.getDate()}
                  </span>
                </div>
              );
            })}
          </div>

          <div className={`grid max-h-[65vh] overflow-y-auto pt-2 ${gridColsClass}`}>
            <div className="border-r border-charcoal/20">
              {SLOTS.map((slot) => {
                const isHour = slot % 60 === 0;
                return (
                  <div
                    key={slot}
                    className={`relative ${isHour ? "border-b border-charcoal/20" : "border-b border-charcoal/10"}`}
                    style={{ height: ROW_HEIGHT }}
                  >
                    {isHour && (
                      <span className="absolute -top-2 right-2 text-xs text-muted-foreground">{minutesToLabel(slot)}</span>
                    )}
                  </div>
                );
              })}
            </div>

            {days.map((day) => {
              const iso = toISODate(day);
              const dayBookings = visibleBookings.filter((b) => toISODate(new Date(b.preferredDateTime)) === iso);
              return (
                <div key={iso} className="relative border-r border-charcoal/20 last:border-r-0">
                  {SLOTS.map((slot) => {
                    const isHour = slot % 60 === 0;
                    const isDragHighlight =
                      dragOverInfo?.iso === iso && slot >= dragOverInfo.slot && slot < dragOverInfo.slot + dragSpan;
                    return (
                      <button
                        key={slot}
                        onClick={() => onSlotClick(day, slot)}
                        onDragOver={(e) => {
                          e.preventDefault();
                          setDragOverInfo({ iso, slot });
                        }}
                        onDrop={handleDrop(day, slot)}
                        className={`block w-full transition-colors hover:bg-cream ${
                          isHour ? "border-b border-charcoal/20" : "border-b border-charcoal/10"
                        } ${isDragHighlight ? "bg-gold/50" : ""}`}
                        style={{ height: ROW_HEIGHT }}
                        aria-label={`Nueva reserva ${WEEKDAY_FMT.format(day)} ${minutesToLabel(slot)}`}
                      />
                    );
                  })}

                  {dayBookings.map((b) => {
                    const preferred = new Date(b.preferredDateTime);
                    const start = preferred.getHours() * 60 + preferred.getMinutes();
                    const top = ((start - DAY_START) / SLOT) * ROW_HEIGHT;
                    const height = (b.service.durationMinutes / SLOT) * ROW_HEIGHT;
                    const style = STATUS_STYLE[b.status];
                    return (
                      <button
                        key={b.id}
                        draggable
                        onDragStart={(e) => {
                          e.dataTransfer.setData("text/plain", b.id);
                          e.dataTransfer.effectAllowed = "move";
                          setDraggedId(b.id);
                        }}
                        onDragEnd={() => {
                          setDraggedId(null);
                          setDragOverInfo(null);
                        }}
                        onClick={() => onBookingClick(b)}
                        className={`absolute inset-x-1 cursor-grab overflow-hidden rounded-lg border-l-4 px-2 py-1 text-left shadow-sm ring-1 ring-border transition-all hover:shadow-md hover:ring-gold/50 active:cursor-grabbing ${style.border} ${style.bg} ${
                          draggedId === b.id ? "opacity-40" : ""
                        }`}
                        style={{ top: top + 2, height: Math.max(height - 4, ROW_HEIGHT - 4) }}
                      >
                        <span className={`block truncate text-xs font-semibold ${style.text}`}>{b.user.name}</span>
                        <span className="block truncate text-[11px] text-muted-foreground">{b.service.name}</span>
                        {height > ROW_HEIGHT && (
                          <span className="block truncate text-[11px] text-muted-foreground">
                            {minutesToLabel(start)}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <p className="pt-4 text-center text-xs text-muted-foreground">
        Toca un espacio vacío para crear una reserva, toca una reserva para editarla, o arrástrala a otro horario para reprogramarla.
      </p>
    </div>
  );
};
