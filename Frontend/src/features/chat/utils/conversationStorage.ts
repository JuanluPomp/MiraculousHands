// Clave de localStorage donde persiste el id de la conversación activa
const CONVERSATION_STORAGE_KEY = "mia_conversation_id";

export function getStoredConversationId(): string | null {
  return localStorage.getItem(CONVERSATION_STORAGE_KEY);
}

export function setStoredConversationId(id: string): void {
  localStorage.setItem(CONVERSATION_STORAGE_KEY, id);
}

export function clearStoredConversationId(): void {
  localStorage.removeItem(CONVERSATION_STORAGE_KEY);
}
