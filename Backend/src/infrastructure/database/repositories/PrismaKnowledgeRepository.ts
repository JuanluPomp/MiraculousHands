import { prisma } from '../../../config/prisma';
import type { IKnowledgeRepository } from '../../../domain/repositories/IKnowledgeRepository';
import type { KnowledgeEntry, CreateKnowledgeEntryInput, UpdateKnowledgeEntryInput } from '../../../domain/entities/KnowledgeEntry';

export class PrismaKnowledgeRepository implements IKnowledgeRepository {
  async findAll(onlyActive = true): Promise<KnowledgeEntry[]> {
    return prisma.knowledgeEntry.findMany({
      where: onlyActive ? { isActive: true } : undefined,
      orderBy: { category: 'asc' },
    });
  }

  async findById(id: string): Promise<KnowledgeEntry | null> {
    return prisma.knowledgeEntry.findUnique({ where: { id } });
  }

  async search(query: string, limit = 5): Promise<KnowledgeEntry[]> {
    // Búsqueda de texto completo con PostgreSQL — to_tsvector sobre título y contenido
    const results = await prisma.$queryRaw<KnowledgeEntry[]>`
      SELECT *
      FROM knowledge_entries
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

  async create(input: CreateKnowledgeEntryInput): Promise<KnowledgeEntry> {
    return prisma.knowledgeEntry.create({
      data: { ...input, tags: input.tags ?? [] },
    });
  }

  async update(id: string, input: UpdateKnowledgeEntryInput): Promise<KnowledgeEntry> {
    return prisma.knowledgeEntry.update({ where: { id }, data: input });
  }

  async delete(id: string): Promise<void> {
    await prisma.knowledgeEntry.delete({ where: { id } });
  }
}
