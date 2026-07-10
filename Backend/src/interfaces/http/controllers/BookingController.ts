import type { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { PrismaUserRepository } from '../../../infrastructure/database/repositories/PrismaUserRepository';
import { PrismaBookingRepository } from '../../../infrastructure/database/repositories/PrismaBookingRepository';
import { PrismaServiceRepository } from '../../../infrastructure/database/repositories/PrismaServiceRepository';
import { CreateBookingUseCase } from '../../../application/usecases/CreateBookingUseCase';
import { ManageBookingUseCase } from '../../../application/usecases/ManageBookingUseCase';

export const createBookingSchema = z.object({
  name: z.string().min(1, 'El nombre es requerido').max(120),
  phone: z.string().regex(/^[0-9+\-\s()]{7,20}$/, 'Ingresa un teléfono válido'),
  email: z.string().email('Ingresa un correo válido'),
  serviceId: z.string().min(1, 'Selecciona un servicio'),
  modality: z.enum(['clinica', 'domicilio']),
  preferredDateTime: z.coerce.date({ required_error: 'Selecciona fecha y hora' }),
  message: z.string().max(1000).optional(),
  conversationId: z.string().optional(),
});

export const updateBookingSchema = z.object({
  status: z.enum(['pending', 'confirmed', 'cancelled']).optional(),
  preferredDateTime: z.coerce.date().optional(),
  message: z.string().max(1000).optional(),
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

  async listAdmin(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const useCase = new ManageBookingUseCase(bookingRepo);
      const bookings = await useCase.listAll();
      res.json({ data: bookings });
    } catch (err) {
      next(err);
    }
  }

  async update(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const useCase = new ManageBookingUseCase(bookingRepo);
      const booking = await useCase.update(req.params.id as string, req.body);
      res.json({ data: booking });
    } catch (err) {
      next(err);
    }
  }

  async delete(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const useCase = new ManageBookingUseCase(bookingRepo);
      await useCase.delete(req.params.id as string);
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  }
}
