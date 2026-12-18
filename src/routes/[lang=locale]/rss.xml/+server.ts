import { version } from '$app/env';
import { localeInfo, type Locale } from '#lib/i18n/locales';
import { t } from '#lib/i18n/messages';
import { href } from '#lib/i18n/routes';
import { absoluteUrl } from '#lib/seo';
import { getNotes } from '#lib/server/content';
import { cdata, escapeXml } from '#lib/xml';
import type { RequestHandler } from './$types';

/**
 * @param html
 * @returns The HTML without the text meant only for screen readers on the site, such as the hint
 *   that a link opens a new tab: a feed reader has no styles to hide it and opens links its own way.
 */
function withoutQuietText(html: string): string {
  return html.replace(/<span class="quiet">[^<]*<\/span>/g, '');
}

// Made by the Node server on request, not prerendered: Node sends a prerendered .xml file as
// text/xml, while feed readers and validators expect application/rss+xml. The feed changes only
// with a new build, so the build's name is its ETag, and a reader that has it gets a 304.
export const prerender = false;

/**
 * @param isoDate YYYY-MM-DD
 * @returns The date in the RFC 822 form that RSS uses.
 */
function rssDate(isoDate: string): string {
  return new Date(`${isoDate}T00:00:00Z`).toUTCString();
}

/**
 * @param locale
 * @returns The RSS 2.0 feed of the notes in one language, with their full text.
 */
function feed(locale: Locale): string {
  const m = t(locale);
  const notes = getNotes(locale);
  const newest = notes
    .map(note => note.updated ?? note.date)
    .sort()
    .at(-1);

  const items = notes.map(note => {
    const url = escapeXml(absoluteUrl(href(locale, 'notes', note.slug)));
    return [
      '<item>',
      `<title>${escapeXml(note.title)}</title>`,
      `<link>${url}</link>`,
      `<guid isPermaLink="true">${url}</guid>`,
      `<pubDate>${rssDate(note.date)}</pubDate>`,
      `<description>${escapeXml(note.description)}</description>`,
      `<content:encoded>${cdata(withoutQuietText(note.html))}</content:encoded>`,
      '</item>',
    ].join('');
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">',
    '<channel>',
    `<title>${escapeXml(m.notes.feedTitle)}</title>`,
    `<link>${escapeXml(absoluteUrl(href(locale, 'notes')))}</link>`,
    `<description>${escapeXml(m.notes.description)}</description>`,
    `<language>${localeInfo[locale].tag}</language>`,
    `<atom:link href="${escapeXml(absoluteUrl(href(locale, 'feed')))}" rel="self" type="application/rss+xml"/>`,
    ...(newest ? [`<lastBuildDate>${rssDate(newest)}</lastBuildDate>`] : []),
    ...items,
    '</channel>',
    '</rss>',
    '',
  ].join('\n');
}

/**
 * @param ifNoneMatch The If-None-Match header of the request.
 * @param etag
 * @returns Whether the reader already has this version of the feed.
 */
function unchanged(ifNoneMatch: string | null, etag: string): boolean {
  return (ifNoneMatch ?? '')
    .split(',')
    .map(tag => tag.trim().replace(/^W\//, ''))
    .some(tag => tag === etag || tag === '*');
}

export const GET: RequestHandler = ({ params, request }) => {
  const etag = `"${version}-${params.lang}"`;
  if (unchanged(request.headers.get('if-none-match'), etag)) {
    return new Response(null, { status: 304, headers: { etag } });
  }
  return new Response(feed(params.lang), {
    headers: { 'content-type': 'application/rss+xml; charset=utf-8', etag },
  });
};
