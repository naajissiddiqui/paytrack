import {
  MAX_AMOUNT,
  MAX_DESCRIPTION_LENGTH,
  MAX_RECIPIENT_LENGTH,
} from '../constants/config';
import {
  CreatePaymentRequest,
  PaymentFormErrors,
  PaymentFormValues,
} from '../types/payment';

const VALID_DECIMAL_PATTERN = /^\d+(\.\d{1,2})?$/;

export interface FormValidationResult {
  isValid: boolean;
  errors: PaymentFormErrors;
  parsed?: CreatePaymentRequest;
}

export function validatePaymentForm(
  values: PaymentFormValues,
): FormValidationResult {
  const errors: PaymentFormErrors = {};

  // Recipient validation
  const trimmedRecipient = values.recipient.trim();
  if (!trimmedRecipient) {
    errors.recipient = 'Recipient name is required.';
  } else if (trimmedRecipient.length > MAX_RECIPIENT_LENGTH) {
    errors.recipient = `Recipient name must be ${MAX_RECIPIENT_LENGTH} characters or less.`;
  }

  // Amount validation
  const trimmedAmount = values.amount.trim();
  let parsedAmount = 0;
  if (!trimmedAmount) {
    errors.amount = 'Amount is required.';
  } else if (trimmedAmount.startsWith('-')) {
    errors.amount = 'Amount must be greater than zero.';
  } else if (!VALID_DECIMAL_PATTERN.test(trimmedAmount)) {
    errors.amount = 'Enter a valid positive number (up to 2 decimal places).';
  } else {
    parsedAmount = Number(trimmedAmount);
    if (!Number.isFinite(parsedAmount) || Number.isNaN(parsedAmount)) {
      errors.amount = 'Amount must be a valid finite number.';
    } else if (parsedAmount <= 0) {
      errors.amount = 'Amount must be greater than zero.';
    } else if (parsedAmount > MAX_AMOUNT) {
      errors.amount = 'Amount cannot exceed ₹1,00,00,000.';
    } else {
      parsedAmount = Math.round(parsedAmount * 100) / 100;
    }
  }

  // Description validation
  const trimmedDescription = values.description.trim();
  if (!trimmedDescription) {
    errors.description = 'Description is required.';
  } else if (trimmedDescription.length > MAX_DESCRIPTION_LENGTH) {
    errors.description = `Description must be ${MAX_DESCRIPTION_LENGTH} characters or less.`;
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors };
  }

  return {
    isValid: true,
    errors: {},
    parsed: {
      recipient: trimmedRecipient,
      amount: parsedAmount,
      description: trimmedDescription,
    },
  };
}
