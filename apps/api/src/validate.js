// Stellar amounts have at most 7 decimal places. Cap the integer part so the
// value cannot exceed what Horizon accepts.
const AMOUNT_PATTERN = /^(?:0|[1-9]\d{0,14})(?:\.\d{1,7})?$/;

/**
 * Returns the amount string if it is a positive Stellar-style decimal,
 * otherwise null. The string is returned unchanged to avoid float rounding.
 */
export function parseAmount(raw) {
  if (typeof raw !== 'string' || !AMOUNT_PATTERN.test(raw)) {
    return null;
  }
  return Number(raw) > 0 ? raw : null;
}
