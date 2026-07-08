export interface KnowledgeBaseEntry {
  id: string;
  category: string;
  title: string;
  content: string;
  tags: string[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface KnowledgeBaseInput {
  category: string;
  title: string;
  content: string;
  tags: string[];
}
