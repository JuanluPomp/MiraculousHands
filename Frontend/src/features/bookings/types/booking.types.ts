export interface BookingPayload {
  name: string;
  phone: string;
  email: string;
  serviceId: string;
  modality: "clinica" | "domicilio";
  preferredDateTime?: string;
  message?: string;
  conversationId?: string;
}
