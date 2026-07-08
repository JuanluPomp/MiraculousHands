import type { Booking, CreateBookingInput } from '../entities/Booking';

export interface IBookingRepository {
  create(input: CreateBookingInput): Promise<Booking>;
}
