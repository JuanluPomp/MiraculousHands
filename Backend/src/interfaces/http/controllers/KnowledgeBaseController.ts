import type { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { PrismaKnowledgeBaseRepository } from '../../../infrastructure/database/repositories/PrismaKnowledgeBaseRepository';
import { ManageKnowledgeBaseUseCase } from '../../../application/usecases/ManageKnowledgeBaseUseCase';

export const createKnowledgeBaseSchema = z.object({
  category: z.string().min(1),
  title: z.string().min(1),
  content: z.string().min(1),
  tags: z.array(z.string()).optional(),
});

export const updateKnowledgeBaseSchema = z.object({
  category: z.string().min(1).optional(),
  title: z.string().min(1).optional(),
  content: z.string().min(1).optional(),
  tags: z.array(z.string()).optional(),
  isActive: z.boolean().optional(),
});

const knowledgeBaseRepo = new PrismaKnowledgeBaseRepository();

export class KnowledgeBaseController {
  async list(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const useCase = new ManageKnowledgeBaseUseCase(knowledgeBaseRepo);
      const entries = await useCase.listAll();
      res.json({ data: entries });
    } catch (err) {
      next(err);
    }
  }

  async getById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const useCase = new ManageKnowledgeBaseUseCase(knowledgeBaseRepo);
      const entry = await useCase.getById(req.params.id as string);
      res.json({ data: entry });
    } catch (err) {
      next(err);
    }
  }

  async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const useCase = new ManageKnowledgeBaseUseCase(knowledgeBaseRepo);
      const entry = await useCase.create(req.body);
      res.status(201).json({ data: entry });
    } catch (err) {
      next(err);
    }
  }

  async update(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const useCase = new ManageKnowledgeBaseUseCase(knowledgeBaseRepo);
      const entry = await useCase.update(req.params.id as string, req.body);
      res.json({ data: entry });
    } catch (err) {
      next(err);
    }
  }

  async delete(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const useCase = new ManageKnowledgeBaseUseCase(knowledgeBaseRepo);
      await useCase.delete(req.params.id as string);
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  }
}
