import type { IKnowledgeBaseRepository } from '../../domain/repositories/IKnowledgeBaseRepository';
import type { KnowledgeBase, CreateKnowledgeBaseInput, UpdateKnowledgeBaseInput } from '../../domain/entities/KnowledgeBase';
import { NotFoundError } from '../../shared/errors/AppError';

export class ManageKnowledgeBaseUseCase {
  constructor(private knowledgeBaseRepo: IKnowledgeBaseRepository) {}

  async listAll(): Promise<KnowledgeBase[]> {
    return this.knowledgeBaseRepo.findAll(false);
  }

  async getById(id: string): Promise<KnowledgeBase> {
    const entry = await this.knowledgeBaseRepo.findById(id);
    if (!entry) throw new NotFoundError('Entrada de la base de conocimiento');
    return entry;
  }

  async create(input: CreateKnowledgeBaseInput): Promise<KnowledgeBase> {
    return this.knowledgeBaseRepo.create(input);
  }

  async update(id: string, input: UpdateKnowledgeBaseInput): Promise<KnowledgeBase> {
    const existing = await this.knowledgeBaseRepo.findById(id);
    if (!existing) throw new NotFoundError('Entrada de la base de conocimiento');
    return this.knowledgeBaseRepo.update(id, input);
  }

  async delete(id: string): Promise<void> {
    const existing = await this.knowledgeBaseRepo.findById(id);
    if (!existing) throw new NotFoundError('Entrada de la base de conocimiento');
    await this.knowledgeBaseRepo.delete(id);
  }
}
