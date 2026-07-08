import { prisma } from '../../../config/prisma';
import type { IKnowledgeBaseRepository } from '../../../domain/repositories/IKnowledgeBaseRepository';
import type { KnowledgeBase, CreateKnowledgeBaseInput, UpdateKnowledgeBaseInput } from '../../../domain/entities/KnowledgeBase';

export class PrismaKnowledgeBaseRepository implements IKnowledgeBaseRepository {
  async findAll(onlyActive = true): Promise<KnowledgeBase[]> {
    return prisma.knowledgeBase.findMany({
      where: onlyActive ? { isActive: true } : undefined,
      orderBy: { category: 'asc' },
    });
  }

  async findById(id: string): Promise<KnowledgeBase | null> {
    return prisma.knowledgeBase.findUnique({ where: { id } });
  }

  async search(query: string, limit = 5): Promise<KnowledgeBase[]> {
    // Búsqueda de texto completo con PostgreSQL — to_tsvector sobre título y contenido
    const results = await prisma.$queryRaw<KnowledgeBase[]>`
      SELECT *
      FROM knowledge_base
      WHERE "isActive" = true
        AND (
          to_tsvector('spanish', title || ' ' || content) @@ plainto_tsquery('spanish', ${query})
          OR title ILIKE ${'%' + query + '%'}
          OR content ILIKE ${'%' + query + '%'}
        )
      ORDER BY ts_rank(
        to_tsvector('spanish', title || ' ' || content),
        plainto_tsquery('spanish', ${query})
      ) DESC
      LIMIT ${limit}
    `;
    return results;
  }

  async create(input: CreateKnowledgeBaseInput): Promise<KnowledgeBase> {
    return prisma.knowledgeBase.create({
      data: { ...input, tags: input.tags ?? [] },
    });
  }

  async update(id: string, input: UpdateKnowledgeBaseInput): Promise<KnowledgeBase> {
    return prisma.knowledgeBase.update({ where: { id }, data: input });
  }

  async delete(id: string): Promise<void> {
    await prisma.knowledgeBase.delete({ where: { id } });
  }
}
