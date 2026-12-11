import { fallbackLocale, locales, type Locale } from '#lib/i18n/locales';
import { alternates, type Alternates } from '#lib/i18n/routes';
import { absoluteUrl } from '#lib/seo';
import { getNotes, getProjects } from '#lib/server/content';
import { escapeXml } from '#lib/xml';
import type { RequestHandler } from './$types';

export const prerender = true;

/** One page in all its languages. */
interface Entry {
  alternates: Alternates;
  /** YYYY-MM-DD of each language version, only where the content says when it changed. */
  lastmod?: Partial<Record<Locale, string>>;
}

/** @returns Every indexable page; okej.app/ only redirects, so it is not listed. */
function entries(): Entry[] {
  // Each translation of a note is a file with its own dates.
  const notes = new Map<string, Required<Entry>>();
  for (const locale of locales) {
    for (const note of getNotes(locale)) {
      const entry = notes.get(note.id) ?? { alternates: note.alternates, lastmod: {} };
      entry.lastmod[locale] = note.updated ?? note.date;
      notes.set(note.id, entry);
    }
  }

  return [
    { alternates: alternates() },
    { alternates: alternates('projects') },
    ...getProjects(fallbackLocale).map(project => ({
      alternates: alternates('projects', project.slug),
    })),
    { alternates: alternates('notes') },
    { alternates: alternates('about') },
    ...notes.values(),
  ];
}

/**
 * @param entry
 * @returns One url element per language version, each listing all versions (hreflang).
 */
function urlElements(entry: Entry): string[] {
  const versions = locales.flatMap(locale => {
    const path = entry.alternates[locale];
    return path ? [{ locale, url: escapeXml(absoluteUrl(path)) }] : [];
  });
  const fallback = versions.find(version => version.locale === fallbackLocale);
  const links =
    versions.length > 1
      ? [
          ...versions.map(
            version =>
              `<xhtml:link rel="alternate" hreflang="${version.locale}" href="${version.url}"/>`
          ),
          ...(fallback
            ? [`<xhtml:link rel="alternate" hreflang="x-default" href="${fallback.url}"/>`]
            : []),
        ]
      : [];

  return versions.map(version => {
    const lastmod = entry.lastmod?.[version.locale];
    return [
      '<url>',
      `<loc>${version.url}</loc>`,
      ...(lastmod ? [`<lastmod>${lastmod}</lastmod>`] : []),
      ...links,
      '</url>',
    ].join('');
  });
}

export const GET: RequestHandler = () => {
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...entries().flatMap(urlElements),
    '</urlset>',
    '',
  ].join('\n');

  return new Response(xml, { headers: { 'content-type': 'application/xml; charset=utf-8' } });
};
