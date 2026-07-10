export const DAY_START = 6 * 60; // 06:00
export const DAY_END = 20 * 60; // 20:00
export const SLOT = 30; // minutos por fila
export const ROW_HEIGHT = 56; // px por fila

export function toISODate(d: Date): string {
  return `${d.getFullYear()}-${(d.getMonth() + 1).toString().padStart(2, "0")}-${d
    .getDate()
    .toString()
    .padStart(2, "0")}`;
}

// Semana inicia en lunes
export function startOfWeek(d: Date): Date {
  const date = new Date(d);
  const day = (date.getDay() + 6) % 7; // Mon=0 ... Sun=6
  date.setDate(date.getDate() - day);
  date.setHours(0, 0, 0, 0);
  return date;
}

export function addDays(d: Date, n: number): Date {
  const date = new Date(d);
  date.setDate(date.getDate() + n);
  return date;
}

// Valor para <input type="date"> en hora local (evita el desfase de toISOString, que usa UTC)
export function toLocalDateInputValue(d: Date): string {
  return toISODate(d);
}

// Valor para <input type="time"> en hora local
export function toLocalTimeInputValue(d: Date): string {
  return `${d.getHours().toString().padStart(2, "0")}:${d.getMinutes().toString().padStart(2, "0")}`;
}

export function minutesToLabel(mins: number): string {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  const period = h >= 12 ? "PM" : "AM";
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${m.toString().padStart(2, "0")} ${period}`;
}
