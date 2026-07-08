import { API_URL } from "@/shared/config/env";
import type { KnowledgeBaseEntry, KnowledgeBaseInput } from "../types/knowledgeBase.types";

const BASE_URL = `${API_URL}/api/knowledge-base`;

async function handle<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const body = await res.json().catch(() => ({ error: "Error inesperado" }));
    throw new Error(body.error ?? "Error inesperado");
  }
  const body = await res.json();
  return body.data as T;
}

export function listKnowledgeBase(): Promise<KnowledgeBaseEntry[]> {
  return fetch(BASE_URL, { credentials: "include" }).then((res) => handle(res));
}

export function createKnowledgeBase(input: KnowledgeBaseInput): Promise<KnowledgeBaseEntry> {
  return fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(input),
  }).then((res) => handle(res));
}

export function updateKnowledgeBase(id: string, input: Partial<KnowledgeBaseInput>): Promise<KnowledgeBaseEntry> {
  return fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(input),
  }).then((res) => handle(res));
}

export async function deleteKnowledgeBase(id: string): Promise<void> {
  const res = await fetch(`${BASE_URL}/${id}`, { method: "DELETE", credentials: "include" });
  if (!res.ok) throw new Error("No se pudo eliminar la entrada");
}
