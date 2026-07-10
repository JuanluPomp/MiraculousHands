import type { BookingModality, BookingStatus } from '../../shared/types';

export interface Booking {
  id: string;
  bookingNumber: number;
  userId: string;
  conversationId?: string | null;
  serviceId: string;
  modality: BookingModality;
  preferredDateTime: Date;
  message?: string | null;
  status: BookingStatus;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateBookingInput {
  userId: string;
  conversationId?: string;
  serviceId: string;
  modality: BookingModality;
  preferredDateTime: Date;
  message?: string;
}

export interface UpdateBookingInput {
  status?: BookingStatus;
  preferredDateTime?: Date;
  message?: string;
}

export interface BookingWithRelations extends Booking {
  user: { id: string; name: string; phone: string; email: string };
  service: { id: string; name: string; durationMinutes: number };
}
