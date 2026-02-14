import { formatPrice, calculateTotal, validateEmail } from './helpers';

describe('formatPrice', () => {
  it('formats positive price correctly', () => {
    expect(formatPrice(1234.56)).toBe('$1,234.56');
  });

  it('formats zero price correctly', () => {
    expect(formatPrice(0)).toBe('$0.00');
  });

  it('formats negative price correctly', () => {
    expect(formatPrice(-99.99)).toBe('-$99.99');
  });
});

describe('calculateTotal', () => {
  it('calculates total for multiple items', () => {
    const items = [
      { price: 10, quantity: 2 },
      { price: 5, quantity: 3 }
    ];
    expect(calculateTotal(items)).toBe(10 * 2 + 5 * 3);
  });

  it('returns 0 for empty array', () => {
    expect(calculateTotal([])).toBe(0);
  });

  it('handles negative prices and quantities', () => {
    const items = [
      { price: -10, quantity: 2 },
      { price: 5, quantity: -3 }
    ];
    expect(calculateTotal(items)).toBe(-10 * 2 + 5 * -3);
  });
});

describe('validateEmail', () => {
  it('returns true for valid email', () => {
    expect(validateEmail('test@example.com')).toBe(true);
  });

  it('returns false for invalid email', () => {
    expect(validateEmail('invalid-email')).toBe(false);
    expect(validateEmail('test@.com')).toBe(false);
    expect(validateEmail('test@com')).toBe(false);
    expect(validateEmail('test@com.')).toBe(false);
    expect(validateEmail('test@com..com')).toBe(false);
  });

  it('returns false for empty string', () => {
    expect(validateEmail('')).toBe(false);
  });
});
