import type { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { PrismaUserRepository } from '../../../infrastructure/database/repositories/PrismaUserRepository';
import { PrismaBookingRepository } from '../../../infrastructure/database/repositories/PrismaBookingRepository';
import { PrismaServiceRepository } from '../../../infrastructure/database/repositories/PrismaServiceRepository';
import { CreateBookingUseCase } from '../../../application/usecases/CreateBookingUseCase';

export const createBookingSchema = z.object({
  name: z.string().min(1, 'El nombre es requerido').max(120),
  phone: z.string().regex(/^[0-9+\-\s()]{7,20}$/, 'Ingresa un teléfono válido'),
  email: z.string().email('Ingresa un correo válido'),
  serviceId: z.string().min(1, 'Selecciona un servicio'),
  modality: z.enum(['clinica', 'domicilio']),
  preferredDateTime: z.coerce.date().optional(),
  message: z.string().max(1000).optional(),
  conversationId: z.string().optional(),
});

const userRepo = new PrismaUserRepository();
const bookingRepo = new PrismaBookingRepository();
const serviceRepo = new PrismaServiceRepository();

export class BookingController {
  async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const useCase = new CreateBookingUseCase(userRepo, bookingRepo, serviceRepo);
      const booking = await useCase.execute(req.body);
      res.status(201).json({ data: booking });
    } catch (err) {
      next(err);
    }
  }
}
