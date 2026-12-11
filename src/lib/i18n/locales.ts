/** Languages of the site, in the order the language switches show them. */
export const locales = ['pl', 'en'] as const;

export type Locale = (typeof locales)[number];

/**
 * Language of everyone the site cannot place in Poland. The x-default alternate of every page
 * points to this version.
 */
export const fallbackLocale: Locale = 'en';

/**
 * okej.app/ opens this language for visitors whose browser reports one of these time zones.
 * Europe/Warsaw is the only time zone of Poland.
 */
export const localeByTimeZone: Readonly<Record<string, Locale>> = {
  'Europe/Warsaw': 'pl',
};

interface LocaleInfo {
  /** Name of the language in that language. */
  name: string;
  /** BCP 47 tag for Intl. */
  tag: string;
  /** Value of og:locale. */
  ogLocale: string;
}

export const localeInfo: Readonly<Record<Locale, LocaleInfo>> = {
  pl: { name: 'Polski', tag: 'pl-PL', ogLocale: 'pl_PL' },
  en: { name: 'English', tag: 'en', ogLocale: 'en_US' },
};

/**
 * @param value
 * @returns Whether the value is one of the site's languages.
 */
export function isLocale(value: unknown): value is Locale {
  return (locales as readonly unknown[]).includes(value);
}
