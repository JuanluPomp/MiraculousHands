import { API_URL } from "@/shared/config/env";
import type { ServiceEntry, ServiceInput } from "../types/service.types";

const BASE_URL = `${API_URL}/api/services`;

async function handle<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const body = await res.json().catch(() => ({ error: "Error inesperado" }));
    throw new Error(body.error ?? "Error inesperado");
  }
  const body = await res.json();
  return body.data as T;
}

// Lista completa (incluye inactivos) — requiere sesión de administrador
export function listServicesAdmin(): Promise<ServiceEntry[]> {
  return fetch(`${BASE_URL}/admin`, { credentials: "include" }).then((res) => handle(res));
}

// Lista pública, solo servicios activos — usada por el formulario de reservas
export function listServicesPublic(): Promise<ServiceEntry[]> {
  return fetch(BASE_URL).then((res) => handle(res));
}

export function createService(input: ServiceInput): Promise<ServiceEntry> {
  return fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(input),
  }).then((res) => handle(res));
}

export function updateService(id: string, input: Partial<ServiceInput & { isActive: boolean }>): Promise<ServiceEntry> {
  return fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(input),
  }).then((res) => handle(res));
}

export async function deleteService(id: string): Promise<void> {
  const res = await fetch(`${BASE_URL}/${id}`, { method: "DELETE", credentials: "include" });
  if (!res.ok) throw new Error("No se pudo eliminar el servicio");
}
