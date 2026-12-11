import { localeInfo, type Locale } from './locales';

/** Forms of a word for each plural category of a language; "other" is required. */
export type PluralForms = Partial<Record<Intl.LDMLPluralRule, string>> & { other: string };

/**
 * @param locale
 * @param count
 * @param forms
 * @returns The count with the matching form of the word, e.g. "4 moduły", "5 modułów".
 */
export function countLabel(locale: Locale, count: number, forms: PluralForms): string {
  const category = new Intl.PluralRules(localeInfo[locale].tag).select(count);
  return `${count} ${forms[category] ?? forms.other}`;
}

/**
 * @param value
 * @returns The number with at least two digits, as panels print it: 1 → "01".
 */
export function twoDigits(value: number): string {
  return String(value).padStart(2, '0');
}

/**
 * @param locale
 * @param isoDate A date in the form YYYY-MM-DD.
 * @param month "long" for article headers, "short" for lists.
 * @returns The date as people write it in that language.
 */
export function formatDate(
  locale: Locale,
  isoDate: string,
  month: 'long' | 'short' = 'long'
): string {
  return new Intl.DateTimeFormat(localeInfo[locale].tag, {
    day: 'numeric',
    month,
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${isoDate}T00:00:00Z`));
}
