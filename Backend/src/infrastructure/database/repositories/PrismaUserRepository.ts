import { prisma } from '../../../config/prisma';
import type { IUserRepository } from '../../../domain/repositories/IUserRepository';
import type { User, CreateUserInput } from '../../../domain/entities/User';

export class PrismaUserRepository implements IUserRepository {
  async create(input: CreateUserInput): Promise<User> {
    return prisma.user.create({ data: input });
  }

  async findByNameAndPhone(name: string, phone: string): Promise<User | null> {
    return prisma.user.findUnique({ where: { name_phone: { name, phone } } });
  }
}
