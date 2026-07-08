import type { Service, CreateServiceInput, UpdateServiceInput } from '../entities/Service';

export interface IServiceRepository {
  findAll(onlyActive?: boolean): Promise<Service[]>;
  findById(id: string): Promise<Service | null>;
  search(query: string, limit?: number): Promise<Service[]>;
  create(input: CreateServiceInput): Promise<Service>;
  update(id: string, input: UpdateServiceInput): Promise<Service>;
  delete(id: string): Promise<void>;
}
