import { API_URL } from "@/shared/config/env";
import type { LoginInput } from "../types/auth.types";

export async function login(input: LoginInput): Promise<void> {
  const res = await fetch(`${API_URL}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(input),
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({ error: "No se pudo iniciar sesión" }));
    throw new Error(body.error ?? "No se pudo iniciar sesión");
  }
}

export async function logout(): Promise<void> {
  await fetch(`${API_URL}/api/auth/logout`, {
    method: "POST",
    credentials: "include",
  });
}

export async function checkSession(): Promise<boolean> {
  const res = await fetch(`${API_URL}/api/auth/me`, {
    credentials: "include",
  });
  return res.ok;
}
