export interface Service {
  id: string;
  name: string;
  category: string;
  description: string;
  tags: string[];
  durationMinutes: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateServiceInput {
  name: string;
  category: string;
  description: string;
  tags?: string[];
  durationMinutes: number;
}

export interface UpdateServiceInput {
  name?: string;
  category?: string;
  description?: string;
  tags?: string[];
  durationMinutes?: number;
  isActive?: boolean;
}
