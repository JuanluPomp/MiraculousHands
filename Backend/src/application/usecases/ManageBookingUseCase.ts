import type { IBookingRepository } from '../../domain/repositories/IBookingRepository';
import type { Booking, UpdateBookingInput, BookingWithRelations } from '../../domain/entities/Booking';
import { NotFoundError } from '../../shared/errors/AppError';

export class ManageBookingUseCase {
  constructor(private bookingRepo: IBookingRepository) {}

  async listAll(): Promise<BookingWithRelations[]> {
    return this.bookingRepo.findAll();
  }

  async getById(id: string): Promise<BookingWithRelations> {
    const booking = await this.bookingRepo.findById(id);
    if (!booking) throw new NotFoundError('Reserva');
    return booking;
  }

  async update(id: string, input: UpdateBookingInput): Promise<Booking> {
    const existing = await this.bookingRepo.findById(id);
    if (!existing) throw new NotFoundError('Reserva');
    return this.bookingRepo.update(id, input);
  }

  async delete(id: string): Promise<void> {
    const existing = await this.bookingRepo.findById(id);
    if (!existing) throw new NotFoundError('Reserva');
    await this.bookingRepo.delete(id);
  }
}
