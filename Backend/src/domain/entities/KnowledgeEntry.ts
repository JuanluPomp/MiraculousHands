export interface KnowledgeEntry {
  id: string;
  category: string;
  title: string;
  content: string;
  tags: string[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateKnowledgeEntryInput {
  category: string;
  title: string;
  content: string;
  tags?: string[];
}

export interface UpdateKnowledgeEntryInput {
  category?: string;
  title?: string;
  content?: string;
  tags?: string[];
  isActive?: boolean;
}
