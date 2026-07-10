import { API_URL } from "@/shared/config/env";
import type { ServiceEntry } from "@/features/services/types/service.types";
import type { BookingEntry, BookingPayload, UpdateBookingInput } from "../types/booking.types";

const BASE_URL = `${API_URL}/api/bookings`;

async function handle<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const body = await res.json().catch(() => ({ error: "Error inesperado" }));
    throw new Error(body.error ?? "Error inesperado");
  }
  const body = await res.json();
  return body.data as T;
}

export async function getServices(): Promise<ServiceEntry[]> {
  const res = await fetch(`${API_URL}/api/services`);
  if (!res.ok) throw new Error("No se pudieron cargar los servicios");
  const body = await res.json();
  return body.data;
}

export async function createBooking(payload: BookingPayload): Promise<void> {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({ error: "No se pudo enviar la solicitud" }));
    throw new Error(body.error ?? "No se pudo enviar la solicitud");
  }
}

// Lista completa de reservas — requiere sesión de administrador
export function listBookingsAdmin(): Promise<BookingEntry[]> {
  return fetch(`${BASE_URL}/admin`, { credentials: "include" }).then((res) => handle(res));
}

export function updateBooking(id: string, input: UpdateBookingInput): Promise<BookingEntry> {
  return fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(input),
  }).then((res) => handle(res));
}

export async function deleteBooking(id: string): Promise<void> {
  const res = await fetch(`${BASE_URL}/${id}`, { method: "DELETE", credentials: "include" });
  if (!res.ok) throw new Error("No se pudo eliminar la reserva");
}
