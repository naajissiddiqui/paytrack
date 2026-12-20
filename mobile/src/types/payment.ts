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

export interface PaymentFormValues {
  recipient: string;
  amount: string;
  description: string;
}

export type PaymentFormErrors = Partial<Record<keyof PaymentFormValues, string>>;

export type RootStackParamList = {
  Dashboard: { successMessage?: string } | undefined;
  AddPayment: undefined;
};
