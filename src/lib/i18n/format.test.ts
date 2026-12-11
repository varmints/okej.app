import { describe, expect, it } from 'vitest';
import { countLabel, formatDate, twoDigits } from './format';
import { t } from './messages';

describe('countLabel', () => {
  it('uses the Polish plural forms', () => {
    const forms = t('pl').modules;
    expect(countLabel('pl', 1, forms)).toBe('1 moduł');
    expect(countLabel('pl', 4, forms)).toBe('4 moduły');
    expect(countLabel('pl', 5, forms)).toBe('5 modułów');
    expect(countLabel('pl', 12, forms)).toBe('12 modułów');
    expect(countLabel('pl', 22, forms)).toBe('22 moduły');
  });

  it('uses the English plural forms', () => {
    const forms = t('en').modules;
    expect(countLabel('en', 1, forms)).toBe('1 module');
    expect(countLabel('en', 4, forms)).toBe('4 modules');
  });

  it('counts notes in both languages', () => {
    expect(countLabel('pl', 1, t('pl').noteCount)).toBe('1 notatka');
    expect(countLabel('pl', 4, t('pl').noteCount)).toBe('4 notatki');
    expect(countLabel('pl', 5, t('pl').noteCount)).toBe('5 notatek');
    expect(countLabel('en', 1, t('en').noteCount)).toBe('1 note');
    expect(countLabel('en', 4, t('en').noteCount)).toBe('4 notes');
  });
});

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
    expect(formatDate('pl', '2026-12-09', 'short')).toBe('9 gru 2026');
    expect(formatDate('en', '2026-12-09')).toBe('December 9, 2026');
    expect(formatDate('en', '2026-12-09', 'short')).toBe('Dec 9, 2026');
  });
});
