import { prisma } from '../../../config/prisma';
import type { IBookingRepository } from '../../../domain/repositories/IBookingRepository';
import type { Booking, CreateBookingInput } from '../../../domain/entities/Booking';

export class PrismaBookingRepository implements IBookingRepository {
  async create(input: CreateBookingInput): Promise<Booking> {
    return prisma.booking.create({ data: input });
  }
}
