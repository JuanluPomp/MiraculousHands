import { prisma } from '../../../config/prisma';
import type { IBookingRepository } from '../../../domain/repositories/IBookingRepository';
import type {
  Booking,
  CreateBookingInput,
  UpdateBookingInput,
  BookingWithRelations,
} from '../../../domain/entities/Booking';

const withRelations = {
  include: {
    user: { select: { id: true, name: true, phone: true, email: true } },
    service: { select: { id: true, name: true, durationMinutes: true } },
  },
} as const;

export class PrismaBookingRepository implements IBookingRepository {
  async create(input: CreateBookingInput): Promise<Booking> {
    return prisma.booking.create({ data: input });
  }

  async findAll(): Promise<BookingWithRelations[]> {
    return prisma.booking.findMany({ ...withRelations, orderBy: { preferredDateTime: 'asc' } });
  }

  async findById(id: string): Promise<BookingWithRelations | null> {
    return prisma.booking.findUnique({ where: { id }, ...withRelations });
  }

  async update(id: string, input: UpdateBookingInput): Promise<Booking> {
    return prisma.booking.update({ where: { id }, data: input });
  }

  async delete(id: string): Promise<void> {
    await prisma.booking.delete({ where: { id } });
  }
}
