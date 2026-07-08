import type { IServiceRepository } from '../../domain/repositories/IServiceRepository';
import type { Service, CreateServiceInput, UpdateServiceInput } from '../../domain/entities/Service';
import { NotFoundError } from '../../shared/errors/AppError';

export class ManageServiceUseCase {
  constructor(private serviceRepo: IServiceRepository) {}

  async listAll(): Promise<Service[]> {
    return this.serviceRepo.findAll(false);
  }

  async getPublicList(): Promise<Service[]> {
    return this.serviceRepo.findAll(true);
  }

  async getById(id: string): Promise<Service> {
    const service = await this.serviceRepo.findById(id);
    if (!service) throw new NotFoundError('Servicio');
    return service;
  }

  async create(input: CreateServiceInput): Promise<Service> {
    return this.serviceRepo.create(input);
  }

  async update(id: string, input: UpdateServiceInput): Promise<Service> {
    const existing = await this.serviceRepo.findById(id);
    if (!existing) throw new NotFoundError('Servicio');
    return this.serviceRepo.update(id, input);
  }

  async delete(id: string): Promise<void> {
    const existing = await this.serviceRepo.findById(id);
    if (!existing) throw new NotFoundError('Servicio');
    await this.serviceRepo.delete(id);
  }
}
