export type BookingStatus = "pending" | "confirmed" | "cancelled";

export interface BookingPayload {
  name: string;
  phone: string;
  email: string;
  serviceId: string;
  modality: "clinica" | "domicilio";
  preferredDateTime: string;
  message?: string;
  conversationId?: string;
}

export interface BookingEntry {
  id: string;
  bookingNumber: number;
  modality: "clinica" | "domicilio";
  preferredDateTime: string;
  message?: string | null;
  status: BookingStatus;
  service: { id: string; name: string; durationMinutes: number };
  user: { id: string; name: string; phone: string; email: string };
}

export interface UpdateBookingInput {
  status?: BookingStatus;
  preferredDateTime?: string;
  message?: string;
}
