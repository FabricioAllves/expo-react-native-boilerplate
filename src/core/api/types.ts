export interface ApiResponse<T> {
  data: T;
}

export interface ApiErrorBody {
  message: string;
  code?: string;
}
