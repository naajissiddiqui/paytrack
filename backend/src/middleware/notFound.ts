import { Request, Response } from 'express';
import { ApiErrorResponse } from '../types/payment';

export function notFoundHandler(
  req: Request,
  res: Response<ApiErrorResponse>,
): void {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
}
