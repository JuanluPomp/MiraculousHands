import { prisma } from '../../../config/prisma';
import type { IServiceRepository } from '../../../domain/repositories/IServiceRepository';
import type { Service, CreateServiceInput, UpdateServiceInput } from '../../../domain/entities/Service';

export class PrismaServiceRepository implements IServiceRepository {
  async findAll(onlyActive = true): Promise<Service[]> {
    return prisma.service.findMany({
      where: onlyActive ? { isActive: true } : undefined,
      orderBy: { category: 'asc' },
    });
  }

  async findById(id: string): Promise<Service | null> {
    return prisma.service.findUnique({ where: { id } });
  }

  async search(query: string, limit = 5): Promise<Service[]> {
    // Búsqueda de texto completo con PostgreSQL — to_tsvector sobre nombre y descripción
    const results = await prisma.$queryRaw<Service[]>`
      SELECT *
      FROM services
      WHERE "isActive" = true
        AND (
          to_tsvector('spanish', name || ' ' || description) @@ plainto_tsquery('spanish', ${query})
          OR name ILIKE ${'%' + query + '%'}
          OR description ILIKE ${'%' + query + '%'}
        )
      ORDER BY ts_rank(
        to_tsvector('spanish', name || ' ' || description),
        plainto_tsquery('spanish', ${query})
      ) DESC
      LIMIT ${limit}
    `;
    return results;
  }

  async create(input: CreateServiceInput): Promise<Service> {
    return prisma.service.create({
      data: { ...input, tags: input.tags ?? [] },
    });
  }

  async update(id: string, input: UpdateServiceInput): Promise<Service> {
    return prisma.service.update({ where: { id }, data: input });
  }

  async delete(id: string): Promise<void> {
    await prisma.service.delete({ where: { id } });
  }
}
