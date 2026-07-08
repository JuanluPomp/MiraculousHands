import type { User, CreateUserInput } from '../entities/User';

export interface IUserRepository {
  create(input: CreateUserInput): Promise<User>;
  findByNameAndPhone(name: string, phone: string): Promise<User | null>;
}
