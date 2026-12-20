import { Payment } from '../types/payment';

/**
 * Fictional sample payment records stored in memory.
 *
 * NOTE: Because this assignment uses in-memory storage instead of a database,
 * any records created at runtime will be lost when the server restarts.
 */
const INITIAL_PAYMENTS: Payment[] = [
  {
    id: '1',
    recipient: 'Rahul Sharma',
    amount: 500,
    description: 'Dinner payment',
    date: '2026-12-19T18:30:00.000Z',
  },
  {
    id: '2',
    recipient: 'Priya Nair',
    amount: 1200,
    description: 'Grocery shopping',
    date: '2026-12-19T12:15:00.000Z',
  },
  {
    id: '3',
    recipient: 'Aman Verma',
    amount: 350.5,
    description: 'Movie tickets split',
    date: '2026-12-18T19:45:00.000Z',
  },
  {
    id: '4',
    recipient: 'Sneha Kulkarni',
    amount: 2400,
    description: 'Electricity bill share',
    date: '2026-12-17T09:20:00.000Z',
  },
  {
    id: '5',
    recipient: 'Vikram Patel',
    amount: 850,
    description: 'Cab fare to airport',
    date: '2026-12-16T06:10:00.000Z',
  },
  {
    id: '6',
    recipient: 'Ananya Iyer',
    amount: 199,
    description: 'Coffee and snacks',
    date: '2026-12-15T15:40:00.000Z',
  },
  {
    id: '7',
    recipient: 'Rohan Mehta',
    amount: 1500,
    description: 'Weekend badminton court booking',
    date: '2026-12-14T11:00:00.000Z',
  },
];

let payments: Payment[] = INITIAL_PAYMENTS.map((item) => ({ ...item }));

export function getAllPayments(): Payment[] {
  return [...payments].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );
}

export function addPayment(payment: Payment): Payment {
  payments.push(payment);
  return payment;
}

/**
 * Resets the in-memory store to the initial fictional seed records.
 * Used in automated tests to ensure isolation between test cases.
 */
export function resetPayments(): void {
  payments = INITIAL_PAYMENTS.map((item) => ({ ...item }));
}

/**
 * Clears all in-memory records.
 * Used in automated tests to verify empty-array responses.
 */
export function clearPayments(): void {
  payments = [];
}
