import type { Locale } from '../locales';
import en from './en';
import pl, { type Messages } from './pl';

export type { Messages };

const messages: Readonly<Record<Locale, Messages>> = { pl, en };

/**
 * @param locale
 * @returns The interface texts in that language.
 */
export function t(locale: Locale): Messages {
  return messages[locale];
}
