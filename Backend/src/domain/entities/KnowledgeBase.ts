export interface KnowledgeBase {
  id: string;
  category: string;
  title: string;
  content: string;
  tags: string[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateKnowledgeBaseInput {
  category: string;
  title: string;
  content: string;
  tags?: string[];
}

export interface UpdateKnowledgeBaseInput {
  category?: string;
  title?: string;
  content?: string;
  tags?: string[];
  isActive?: boolean;
}
