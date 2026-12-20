import {
  FetchBaseQueryError,
  createApi,
  fetchBaseQuery,
} from '@reduxjs/toolkit/query/react';
import { SerializedError } from '@reduxjs/toolkit';
import { API_BASE_URL, REQUEST_TIMEOUT_MS } from '../constants/config';
import {
  ApiErrorResponse,
  ApiResponse,
  CreatePaymentRequest,
  Payment,
} from '../types/payment';

export const paymentApi = createApi({
  reducerPath: 'paymentApi',
  baseQuery: fetchBaseQuery({
    baseUrl: API_BASE_URL,
    timeout: REQUEST_TIMEOUT_MS,
    prepareHeaders: (headers) => {
      headers.set('Accept', 'application/json');
      headers.set('Content-Type', 'application/json');
      return headers;
    },
  }),
  tagTypes: ['Payments'],
  endpoints: (builder) => ({
    getPayments: builder.query<Payment[], void>({
      query: () => '/payments',
      transformResponse: (response: ApiResponse<Payment[]>) => {
        if (!response || !Array.isArray(response.data)) {
          return [];
        }
        return [...response.data].sort(
          (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
        );
      },
      providesTags: [{ type: 'Payments', id: 'LIST' }],
    }),
    createPayment: builder.mutation<ApiResponse<Payment>, CreatePaymentRequest>({
      query: (body) => ({
        url: '/payments',
        method: 'POST',
        body,
      }),
      invalidatesTags: [{ type: 'Payments', id: 'LIST' }],
    }),
  }),
});

export const { useGetPaymentsQuery, useCreatePaymentMutation } = paymentApi;

export interface ParsedApiError {
  message: string;
  fieldErrors?: Record<string, string>;
}

function isFetchBaseQueryError(error: unknown): error is FetchBaseQueryError {
  return typeof error === 'object' && error !== null && 'status' in error;
}

function isApiErrorBody(data: unknown): data is ApiErrorResponse {
  return (
    typeof data === 'object' &&
    data !== null &&
    'message' in data &&
    typeof (data as ApiErrorResponse).message === 'string'
  );
}

export function extractApiError(
  error: FetchBaseQueryError | SerializedError | undefined,
): ParsedApiError {
  if (!error) {
    return { message: 'An unexpected error occurred. Please try again.' };
  }

  if (isFetchBaseQueryError(error)) {
    if (error.status === 'TIMEOUT_ERROR') {
      return {
        message: `Request timed out while reaching ${API_BASE_URL}. Please ensure the backend server is running.`,
      };
    }

    if (error.status === 'FETCH_ERROR') {
      return {
        message: `Cannot connect to the server at ${API_BASE_URL}. Make sure the backend is running and reachable from this device.`,
      };
    }

    if (error.status === 'PARSING_ERROR') {
      return {
        message: 'Received an invalid response from the server.',
      };
    }

    if (isApiErrorBody(error.data)) {
      return {
        message: error.data.message,
        fieldErrors: error.data.errors,
      };
    }

    return {
      message: `Server returned an error (HTTP ${String(error.status)}).`,
    };
  }

  return {
    message: error.message || 'An unexpected error occurred. Please try again.',
  };
}
