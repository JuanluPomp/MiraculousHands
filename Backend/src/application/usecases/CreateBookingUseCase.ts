import type { IUserRepository } from '../../domain/repositories/IUserRepository';
import type { IBookingRepository } from '../../domain/repositories/IBookingRepository';
import type { IServiceRepository } from '../../domain/repositories/IServiceRepository';
import type { Booking } from '../../domain/entities/Booking';
import type { BookingModality } from '../../shared/types';
import { NotFoundError } from '../../shared/errors/AppError';

export interface CreateBookingInput {
  name: string;
  phone: string;
  email: string;
  serviceId: string;
  modality: BookingModality;
  preferredDateTime?: Date;
  message?: string;
  conversationId?: string;
}

export class CreateBookingUseCase {
  constructor(
    private userRepo: IUserRepository,
    private bookingRepo: IBookingRepository,
    private serviceRepo: IServiceRepository
  ) {}

  async execute(input: CreateBookingInput): Promise<Booking> {
    const { name, phone, email, serviceId, modality, preferredDateTime, message, conversationId } = input;

    const serviceEntity = await this.serviceRepo.findById(serviceId);
    if (!serviceEntity) throw new NotFoundError('Servicio');

    // Reutilizar el usuario si nombre y teléfono coinciden con uno ya registrado
    const existingUser = await this.userRepo.findByNameAndPhone(name, phone);
    const user = existingUser ?? (await this.userRepo.create({ name, phone, email }));

    return this.bookingRepo.create({
      userId: user.id,
      conversationId,
      serviceId: serviceEntity.id,
      modality,
      preferredDateTime,
      message,
    });
  }
}
