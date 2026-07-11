import type { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { PrismaServiceRepository } from '../../../infrastructure/database/repositories/PrismaServiceRepository';
import { ManageServiceUseCase } from '../../../application/usecases/ManageServiceUseCase';

export const createServiceSchema = z.object({
  name: z.string().min(1, 'El nombre es requerido'),
  category: z.string().min(1, 'La categoría es requerida'),
  description: z.string().min(1, 'La descripción es requerida'),
  tags: z.array(z.string()).optional(),
  durationMinutes: z.number().int().positive('La duración debe ser un número positivo'),
  price: z.number().int().positive('El precio debe ser un número positivo').optional(),
});

export const updateServiceSchema = z.object({
  name: z.string().min(1).optional(),
  category: z.string().min(1).optional(),
  description: z.string().min(1).optional(),
  tags: z.array(z.string()).optional(),
  durationMinutes: z.number().int().positive().optional(),
  price: z.number().int().positive().optional().nullable(),
  isActive: z.boolean().optional(),
});

const serviceRepo = new PrismaServiceRepository();

export class ServiceController {
  async listPublic(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const useCase = new ManageServiceUseCase(serviceRepo);
      const services = await useCase.getPublicList();
      res.json({ data: services });
    } catch (err) {
      next(err);
    }
  }

  async listAdmin(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const useCase = new ManageServiceUseCase(serviceRepo);
      const services = await useCase.listAll();
      res.json({ data: services });
    } catch (err) {
      next(err);
    }
  }

  async getById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const useCase = new ManageServiceUseCase(serviceRepo);
      const service = await useCase.getById(req.params.id as string);
      res.json({ data: service });
    } catch (err) {
      next(err);
    }
  }

  async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const useCase = new ManageServiceUseCase(serviceRepo);
      const service = await useCase.create(req.body);
      res.status(201).json({ data: service });
    } catch (err) {
      next(err);
    }
  }

  async update(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const useCase = new ManageServiceUseCase(serviceRepo);
      const service = await useCase.update(req.params.id as string, req.body);
      res.json({ data: service });
    } catch (err) {
      next(err);
    }
  }

  async delete(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const useCase = new ManageServiceUseCase(serviceRepo);
      await useCase.delete(req.params.id as string);
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  }
}
