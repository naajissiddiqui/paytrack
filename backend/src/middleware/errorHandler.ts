import { NextFunction, Request, Response } from 'express';
import { ApiErrorResponse } from '../types/payment';

interface HttpError extends Error {
  status?: number;
  type?: string;
}

export function errorHandler(
  err: HttpError,
  _req: Request,
  res: Response<ApiErrorResponse>,
  _next: NextFunction,
): void {
  // Handle malformed JSON payloads from express.json()
  if (err instanceof SyntaxError && err.status === 400 && err.type === 'entity.parse.failed') {
    res.status(400).json({
      success: false,
      message: 'Invalid JSON payload',
      errors: {
        body: 'Request body contains malformed JSON',
      },
    });
    return;
  }

  const statusCode =
    typeof err.status === 'number' && err.status >= 400 && err.status < 600
      ? err.status
      : 500;

  if (statusCode >= 500) {
    console.error('[Server Error]', err);
  }

  res.status(statusCode).json({
    success: false,
    message: statusCode >= 500 ? 'Internal server error' : err.message || 'Request failed',
  });
}
