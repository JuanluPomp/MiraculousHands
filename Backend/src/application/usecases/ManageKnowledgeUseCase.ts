import type { IKnowledgeRepository } from '../../domain/repositories/IKnowledgeRepository';
import type { KnowledgeEntry, CreateKnowledgeEntryInput, UpdateKnowledgeEntryInput } from '../../domain/entities/KnowledgeEntry';
import { NotFoundError } from '../../shared/errors/AppError';

export class ManageKnowledgeUseCase {
  constructor(private knowledgeRepo: IKnowledgeRepository) {}

  async listAll(): Promise<KnowledgeEntry[]> {
    return this.knowledgeRepo.findAll(false);
  }

  async create(input: CreateKnowledgeEntryInput): Promise<KnowledgeEntry> {
    return this.knowledgeRepo.create(input);
  }

  async update(id: string, input: UpdateKnowledgeEntryInput): Promise<KnowledgeEntry> {
    const existing = await this.knowledgeRepo.findById(id);
    if (!existing) throw new NotFoundError('Entrada de conocimiento');
    return this.knowledgeRepo.update(id, input);
  }

  async delete(id: string): Promise<void> {
    const existing = await this.knowledgeRepo.findById(id);
    if (!existing) throw new NotFoundError('Entrada de conocimiento');
    await this.knowledgeRepo.delete(id);
  }
}
