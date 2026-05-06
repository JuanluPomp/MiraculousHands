export type MessageRole = 'user' | 'assistant';

export interface ApiResponse<T = unknown> {
  data: T;
  message?: string;
}

export interface PaginationParams {
  page?: number;
  limit?: number;
}
