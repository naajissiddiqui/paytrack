/**
 * Formats a numeric amount using Indian Rupee (INR) grouping (e.g., ₹1,23,456.78).
 * Implemented without relying on optional ICU locale bundles so output is
 * identical across Hermes, JSC, Android, iOS, and Jest.
 */
export function formatINR(amount: number): string {
  const safeAmount = Number.isFinite(amount) ? amount : 0;
  const isNegative = safeAmount < 0;
  const absolute = Math.abs(safeAmount);
  const [integerPart, decimalPart] = absolute.toFixed(2).split('.');

  const formattedInteger = formatIndianInteger(integerPart);
  return `${isNegative ? '-' : ''}₹${formattedInteger}.${decimalPart}`;
}

function formatIndianInteger(digits: string): string {
  if (digits.length <= 3) {
    return digits;
  }

  const lastThree = digits.slice(-3);
  const rest = digits.slice(0, -3);
  const groupedRest = rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',');

  return `${groupedRest},${lastThree}`;
}

export function calculateTotalPayments(
  payments: ReadonlyArray<{ amount: number }>,
): number {
  const total = payments.reduce((sum, item) => {
    const value = Number.isFinite(item.amount) ? item.amount : 0;
    return sum + value;
  }, 0);

  return Math.round(total * 100) / 100;
}
