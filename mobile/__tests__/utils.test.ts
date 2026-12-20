import { calculateTotalPayments, formatINR } from '../src/utils/currency';
import { formatPaymentDate, getInitials } from '../src/utils/date';
import { validatePaymentForm } from '../src/utils/validation';

describe('currency utilities', () => {
  it('formats INR amounts with Indian grouping and 2 decimals', () => {
    expect(formatINR(0)).toBe('₹0.00');
    expect(formatINR(500)).toBe('₹500.00');
    expect(formatINR(1200)).toBe('₹1,200.00');
    expect(formatINR(123456.7)).toBe('₹1,23,456.70');
    expect(formatINR(10000000)).toBe('₹1,00,00,000.00');
  });

  it('calculates totals dynamically from all records', () => {
    expect(calculateTotalPayments([])).toBe(0);
    expect(
      calculateTotalPayments([
        { amount: 500 },
        { amount: 1200 },
        { amount: 300 },
      ]),
    ).toBe(2000);
    expect(
      calculateTotalPayments([{ amount: 10.1 }, { amount: 20.2 }]),
    ).toBe(30.3);
  });
});

describe('date utilities', () => {
  it('returns initials cleanly', () => {
    expect(getInitials('Rahul Sharma')).toBe('RS');
    expect(getInitials('Aman')).toBe('AM');
    expect(getInitials('  ')).toBe('?');
  });

  it('handles invalid ISO date strings gracefully', () => {
    expect(formatPaymentDate('not-a-date')).toBe('Unknown date');
  });
});

describe('validatePaymentForm', () => {
  it('accepts valid trimmed input and decimal amounts', () => {
    const result = validatePaymentForm({
      recipient: '  Rahul Sharma  ',
      amount: '450.50',
      description: '  Dinner payment  ',
    });

    expect(result.isValid).toBe(true);
    expect(result.errors).toEqual({});
    expect(result.parsed).toEqual({
      recipient: 'Rahul Sharma',
      amount: 450.5,
      description: 'Dinner payment',
    });
  });

  it('rejects empty and whitespace-only fields', () => {
    const result = validatePaymentForm({
      recipient: '   ',
      amount: '   ',
      description: '   ',
    });

    expect(result.isValid).toBe(false);
    expect(result.errors.recipient).toBeDefined();
    expect(result.errors.amount).toBeDefined();
    expect(result.errors.description).toBeDefined();
  });

  it('rejects zero, negative, alphabetic, and invalid decimal amounts', () => {
    for (const invalidAmount of ['0', '0.00', '-50', 'abc', '12.345', '12.', 'Infinity', 'NaN']) {
      const result = validatePaymentForm({
        recipient: 'Aman',
        amount: invalidAmount,
        description: 'Test',
      });
      expect(result.isValid).toBe(false);
      expect(result.errors.amount).toBeDefined();
    }
  });

  it('rejects descriptions exceeding 200 characters', () => {
    const result = validatePaymentForm({
      recipient: 'Aman',
      amount: '100',
      description: 'x'.repeat(201),
    });

    expect(result.isValid).toBe(false);
    expect(result.errors.description).toBeDefined();
  });
});
