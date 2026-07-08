export interface ServiceEntry {
  id: string;
  name: string;
  category: string;
  description: string;
  tags: string[];
  durationMinutes: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ServiceInput {
  name: string;
  category: string;
  description: string;
  tags: string[];
  durationMinutes: number;
}
