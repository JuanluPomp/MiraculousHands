import { API_URL } from "@/shared/config/env";
import type { ServiceEntry } from "@/features/services/types/service.types";
import type { BookingPayload } from "../types/booking.types";

export async function getServices(): Promise<ServiceEntry[]> {
  const res = await fetch(`${API_URL}/api/services`);
  if (!res.ok) throw new Error("No se pudieron cargar los servicios");
  const body = await res.json();
  return body.data;
}

export async function createBooking(payload: BookingPayload): Promise<void> {
  const res = await fetch(`${API_URL}/api/bookings`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({ error: "No se pudo enviar la solicitud" }));
    throw new Error(body.error ?? "No se pudo enviar la solicitud");
  }
}
