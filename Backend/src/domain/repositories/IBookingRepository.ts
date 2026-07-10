import type { Booking, CreateBookingInput, UpdateBookingInput, BookingWithRelations } from '../entities/Booking';

export interface IBookingRepository {
  create(input: CreateBookingInput): Promise<Booking>;
  findAll(): Promise<BookingWithRelations[]>;
  findById(id: string): Promise<BookingWithRelations | null>;
  update(id: string, input: UpdateBookingInput): Promise<Booking>;
  delete(id: string): Promise<void>;
}
