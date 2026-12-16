import { localeInfo, type Locale } from './locales';

/**
 * @param value
 * @returns The number with at least two digits, as the index of projects shows it: 1 → "01".
 */
export function twoDigits(value: number): string {
  return String(value).padStart(2, '0');
}

/**
 * @param locale
 * @param isoDate A date in the form YYYY-MM-DD.
 * @returns The date as people write it in that language.
 */
export function formatDate(locale: Locale, isoDate: string): string {
  return new Intl.DateTimeFormat(localeInfo[locale].tag, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${isoDate}T00:00:00Z`));
}
