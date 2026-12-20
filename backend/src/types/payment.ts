export interface Payment {
  id: string;
  recipient: string;
  amount: number;
  description: string;
  date: string;
}

export interface CreatePaymentRequest {
  recipient: string;
  amount: number;
  description: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}

export interface ApiErrorResponse {
  success: false;
  message: string;
  errors?: Record<string, string>;
}

export interface ValidationResult {
  isValid: boolean;
  errors: Record<string, string>;
  sanitized?: CreatePaymentRequest;
}
