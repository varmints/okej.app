import { describe, expect, it } from 'vitest';
import { formatDate, twoDigits } from './format';

describe('twoDigits', () => {
  it('pads numbers below ten with a zero', () => {
    expect(twoDigits(1)).toBe('01');
    expect(twoDigits(9)).toBe('09');
    expect(twoDigits(10)).toBe('10');
    expect(twoDigits(128)).toBe('128');
  });
});

describe('formatDate', () => {
  it('writes dates the way each language does', () => {
    expect(formatDate('pl', '2026-12-09')).toBe('9 grudnia 2026');
    expect(formatDate('en', '2026-12-09')).toBe('December 9, 2026');
  });
});
