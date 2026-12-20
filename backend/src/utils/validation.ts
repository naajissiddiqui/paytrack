import { ValidationResult } from '../types/payment';

export const MAX_RECIPIENT_LENGTH = 100;
export const MAX_DESCRIPTION_LENGTH = 200;
export const MAX_AMOUNT = 10_000_000;

export function validateCreatePayment(body: unknown): ValidationResult {
  const errors: Record<string, string> = {};

  if (body === null || typeof body !== 'object' || Array.isArray(body)) {
    return {
      isValid: false,
      errors: {
        body: 'Request body must be a valid JSON object',
      },
    };
  }

  const payload = body as Record<string, unknown>;

  // Validate recipient
  const rawRecipient = payload.recipient;
  let trimmedRecipient = '';
  if (typeof rawRecipient !== 'string') {
    errors.recipient = 'Recipient name is required and must be a string';
  } else {
    trimmedRecipient = rawRecipient.trim();
    if (trimmedRecipient.length === 0) {
      errors.recipient = 'Recipient name cannot be empty';
    } else if (trimmedRecipient.length > MAX_RECIPIENT_LENGTH) {
      errors.recipient = `Recipient name must not exceed ${MAX_RECIPIENT_LENGTH} characters`;
    }
  }

  // Validate amount
  const rawAmount = payload.amount;
  let validAmount = 0;
  if (rawAmount === undefined || rawAmount === null) {
    errors.amount = 'Amount is required';
  } else if (typeof rawAmount !== 'number') {
    errors.amount = 'Amount must be a valid number';
  } else if (!Number.isFinite(rawAmount) || Number.isNaN(rawAmount)) {
    errors.amount = 'Amount must be a finite number';
  } else if (rawAmount <= 0) {
    errors.amount = 'Amount must be a positive number';
  } else if (rawAmount > MAX_AMOUNT) {
    errors.amount = `Amount must not exceed ${MAX_AMOUNT.toLocaleString('en-IN')}`;
  } else {
    validAmount = Math.round(rawAmount * 100) / 100;
    if (validAmount <= 0) {
      errors.amount = 'Amount must be at least 0.01';
    }
  }

  // Validate description
  const rawDescription = payload.description;
  let trimmedDescription = '';
  if (typeof rawDescription !== 'string') {
    errors.description = 'Description is required and must be a string';
  } else {
    trimmedDescription = rawDescription.trim();
    if (trimmedDescription.length === 0) {
      errors.description = 'Description cannot be empty';
    } else if (trimmedDescription.length > MAX_DESCRIPTION_LENGTH) {
      errors.description = `Description must not exceed ${MAX_DESCRIPTION_LENGTH} characters`;
    }
  }

  if (Object.keys(errors).length > 0) {
    return {
      isValid: false,
      errors,
    };
  }

  return {
    isValid: true,
    errors: {},
    sanitized: {
      recipient: trimmedRecipient,
      amount: validAmount,
      description: trimmedDescription,
    },
  };
}
