import { twoDigits } from './format';
import { isLocale, locales, type Locale } from './locales';

/**
 * Path segment of each section in each language. The route folders under src/routes/[lang=locale]
 * use the English segments; the reroute hook (src/hooks.ts) maps the others to them.
 */
export const sections = {
  projects: { pl: 'projekty', en: 'projects' },
  notes: { pl: 'notatki', en: 'notes' },
  about: { pl: 'o-mnie', en: 'about' },
  feed: { pl: 'rss.xml', en: 'rss.xml' },
} as const satisfies Record<string, Record<Locale, string>>;

export type Section = keyof typeof sections;

/** The sections the main navigation links to, in its order; contact comes after them. */
export const navSections = ['projects', 'notes', 'about'] as const satisfies readonly Section[];

/**
 * @param section
 * @returns The section's number in the main navigation, which its page shows beside the title,
 *   e.g. "03" for the about page.
 */
export function navNumber(section: (typeof navSections)[number]): string {
  return twoDigits(navSections.indexOf(section) + 1);
}

/** Sections whose entries have pages of their own: /pl/projekty/<slug>. */
const collections: ReadonlySet<Section> = new Set<Section>(['projects', 'notes']);

/** Public paths of one page in each language that has it. */
export type Alternates = Partial<Record<Locale, string>>;

export interface PublicPath {
  locale: Locale;
  section?: Section;
  slug?: string;
}

/**
 * @param locale
 * @param section
 * @param slug
 * @returns The public path, e.g. /pl/projekty/kosmische.
 */
export function href(locale: Locale, section?: Section, slug?: string): string {
  const parts: string[] = [locale];
  if (section) parts.push(sections[section][locale]);
  if (slug) parts.push(slug);
  return `/${parts.join('/')}`;
}

/**
 * @param pathname
 * @returns The path's segments after the leading slash; one trailing slash is ignored.
 */
function segments(pathname: string): string[] {
  const trimmed = pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
  return trimmed.split('/').slice(1);
}

/**
 * @param pathname
 * @returns The language of a path inside a language version, otherwise null.
 */
export function localeFromPath(pathname: string): Locale | null {
  const [first] = segments(pathname);
  return isLocale(first) ? first : null;
}

/**
 * @param locale
 * @param segment
 * @returns The section with this segment in this language.
 */
function sectionOf(locale: Locale, segment: string): Section | undefined {
  return (Object.keys(sections) as Section[]).find(
    section => sections[section][locale] === segment
  );
}

/**
 * Reads a public path. A segment of another language (/pl/projects) is not a public path.
 * @param pathname
 * @returns The language, section and slug, or null for paths outside the language versions.
 */
export function parsePublicPath(pathname: string): PublicPath | null {
  const [locale, segment, slug, ...rest] = segments(pathname);
  if (!isLocale(locale) || rest.length > 0) return null;
  if (segment === undefined) return { locale };

  const section = sectionOf(locale, segment);
  if (!section) return null;
  if (slug === undefined) return { locale, section };
  if (!collections.has(section) || slug === '') return null;
  return { locale, section, slug };
}

/**
 * @param pathname
 * @returns The path of the route that renders a public path, or null when it is not one.
 */
export function toInternalPath(pathname: string): string | null {
  const parsed = parsePublicPath(pathname);
  if (!parsed) return null;
  const { locale, section, slug } = parsed;
  const parts: string[] = [locale];
  if (section) parts.push(sections[section].en);
  if (slug) parts.push(slug);
  return `/${parts.join('/')}`;
}

/**
 * @param section
 * @param slugs The slug in each language that has the page, or one slug that all languages share.
 * @returns The public path of each language version.
 */
export function alternates(
  section?: Section,
  slugs?: string | Partial<Record<Locale, string>>
): Alternates {
  const result: Alternates = {};
  for (const locale of locales) {
    const slug = typeof slugs === 'object' ? slugs[locale] : slugs;
    if (typeof slugs === 'object' && slug === undefined) continue;
    result[locale] = href(locale, section, slug);
  }
  return result;
}
