import { randomUUID } from 'crypto';
import { Request, Response, NextFunction } from 'express';
import { addPayment, getAllPayments } from '../data/payments';
import { ApiErrorResponse, ApiResponse, Payment } from '../types/payment';
import { validateCreatePayment } from '../utils/validation';

export function getPayments(
  _req: Request,
  res: Response<ApiResponse<Payment[]>>,
  next: NextFunction,
): void {
  try {
    const records = getAllPayments();
    res.status(200).json({
      success: true,
      data: records,
    });
  } catch (error) {
    next(error);
  }
}

export function createPayment(
  req: Request,
  res: Response<ApiResponse<Payment> | ApiErrorResponse>,
  next: NextFunction,
): void {
  try {
    const validation = validateCreatePayment(req.body);

    if (!validation.isValid || !validation.sanitized) {
      res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validation.errors,
      });
      return;
    }

    // Always generate id and creation timestamp on the server.
    const newPayment: Payment = {
      id: randomUUID(),
      recipient: validation.sanitized.recipient,
      amount: validation.sanitized.amount,
      description: validation.sanitized.description,
      date: new Date().toISOString(),
    };

    addPayment(newPayment);

    res.status(201).json({
      success: true,
      message: 'Payment record created successfully',
      data: newPayment,
    });
  } catch (error) {
    next(error);
  }
}
