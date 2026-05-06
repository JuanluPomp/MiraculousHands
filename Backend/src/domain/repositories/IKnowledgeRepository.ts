import type { KnowledgeEntry, CreateKnowledgeEntryInput, UpdateKnowledgeEntryInput } from '../entities/KnowledgeEntry';

export interface IKnowledgeRepository {
  findAll(onlyActive?: boolean): Promise<KnowledgeEntry[]>;
  findById(id: string): Promise<KnowledgeEntry | null>;
  search(query: string, limit?: number): Promise<KnowledgeEntry[]>;
  create(input: CreateKnowledgeEntryInput): Promise<KnowledgeEntry>;
  update(id: string, input: UpdateKnowledgeEntryInput): Promise<KnowledgeEntry>;
  delete(id: string): Promise<void>;
}
