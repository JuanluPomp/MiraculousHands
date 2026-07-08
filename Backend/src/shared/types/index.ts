export type MessageRole = 'user' | 'assistant';
export type BookingModality = 'clinica' | 'domicilio';
export type BookingStatus = 'pending' | 'confirmed' | 'cancelled';

export interface ApiResponse<T = unknown> {
  data: T;
  message?: string;
}

export interface PaginationParams {
  page?: number;
  limit?: number;
}
