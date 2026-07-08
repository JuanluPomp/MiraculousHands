import type { KnowledgeBase, CreateKnowledgeBaseInput, UpdateKnowledgeBaseInput } from '../entities/KnowledgeBase';

export interface IKnowledgeBaseRepository {
  findAll(onlyActive?: boolean): Promise<KnowledgeBase[]>;
  findById(id: string): Promise<KnowledgeBase | null>;
  search(query: string, limit?: number): Promise<KnowledgeBase[]>;
  create(input: CreateKnowledgeBaseInput): Promise<KnowledgeBase>;
  update(id: string, input: UpdateKnowledgeBaseInput): Promise<KnowledgeBase>;
  delete(id: string): Promise<void>;
}
