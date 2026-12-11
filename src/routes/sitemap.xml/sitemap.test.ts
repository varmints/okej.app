import { afterEach, describe, expect, it, vi } from 'vitest';
import type { Note } from '#lib/content/types';
import { locales, type Locale } from '#lib/i18n/locales';
import { alternates } from '#lib/i18n/routes';
import { absoluteUrl } from '#lib/seo';
import type * as Content from '#lib/server/content';
import { getNotes } from '#lib/server/content';
import { GET } from './+server';

/** Notes added to the site's own, for cases its content does not have yet. */
const extraNotes = vi.hoisted((): Note[] => []);

vi.mock('#lib/server/content', async importOriginal => {
  const content = await importOriginal<typeof Content>();
  return {
    ...content,
    getNotes: (locale: Locale): readonly Note[] => [
      ...content.getNotes(locale),
      ...extraNotes.filter(note => note.locale === locale),
    ],
  };
});

afterEach(() => {
  extraNotes.length = 0;
});

/** One url element of the sitemap. */
interface SitemapUrl {
  loc: string;
  lastmod?: string;
  /** The href of each hreflang link, x-default included. */
  versions: Map<string, string>;
}

/** @returns The url elements of the sitemap, by their loc. */
async function sitemapUrls(): Promise<Map<string, SitemapUrl>> {
  const xml = await (await GET({} as never)).text();
  const urls = xml
    .split('<url>')
    .slice(1)
    .map((url): SitemapUrl => {
      const lastmod = /<lastmod>([^<]+)<\/lastmod>/.exec(url)?.[1];
      return {
        loc: /<loc>([^<]+)<\/loc>/.exec(url)?.[1] ?? '',
        ...(lastmod ? { lastmod } : {}),
        versions: new Map(
          [...url.matchAll(/hreflang="([^"]+)" href="([^"]+)"/g)].map(
            ([, lang = '', href = '']) => [lang, href]
          )
        ),
      };
    });
  expect(urls.length).toBeGreaterThan(0);
  expect(new Set(urls.map(url => url.loc)).size).toBe(urls.length);
  return new Map(urls.map(url => [url.loc, url]));
}

/**
 * Every published version of a note gets its own url element, linked to exactly the versions that
 * are published (none when there is only one) and dated by its own file.
 * @param urls
 */
function expectNotesAsPublished(urls: Map<string, SitemapUrl>): void {
  for (const locale of locales) {
    for (const note of getNotes(locale)) {
      const published = Object.entries(note.alternates).flatMap(([lang, path]) =>
        path ? [[lang, absoluteUrl(path)] as const] : []
      );
      const english = note.alternates.en;
      const versions =
        published.length > 1
          ? [...published, ...(english ? [['x-default', absoluteUrl(english)] as const] : [])]
          : [];
      const url = urls.get(absoluteUrl(note.alternates[locale] ?? ''));

      expect(url?.versions, `${locale} ${note.id}`).toEqual(new Map(versions));
      expect(url?.lastmod, `${locale} ${note.id}`).toBe(note.updated ?? note.date);
    }
  }
}

/** @returns The address of every published version of a note. */
function noteUrls(): Set<string> {
  return new Set(
    locales.flatMap(locale =>
      getNotes(locale).map(note => absoluteUrl(note.alternates[locale] ?? ''))
    )
  );
}

/**
 * @param fields
 * @param date
 * @returns A note for a case the site's content does not have yet.
 */
function fixtureNote(
  fields: Pick<Note, 'id' | 'locale' | 'slug' | 'alternates'> & Pick<Partial<Note>, 'updated'>,
  date: string
): Note {
  return {
    ...fields,
    title: 'Fixture',
    description: 'A note for this test.',
    date,
    html: '<p>Fixture.</p>',
  };
}

describe('sitemap.xml', () => {
  it('lists every page in each language once, without the language chooser', async () => {
    const response = await GET({} as never);
    expect(response.headers.get('content-type')).toBe('application/xml; charset=utf-8');

    const locs = [...(await sitemapUrls()).keys()];
    expect(locs).toEqual(
      expect.arrayContaining([
        'https://okej.app/pl',
        'https://okej.app/en',
        'https://okej.app/pl/projekty/kosmische',
        'https://okej.app/en/projects/kosmische',
        'https://okej.app/pl/o-mnie',
        'https://okej.app/en/about',
      ])
    );
    expect(locs).not.toContain('https://okej.app/');
  });

  it('links every version of a page to all its versions, English as the default', async () => {
    const urls = await sitemapUrls();
    for (const loc of ['https://okej.app/pl/projekty/kosmische', 'https://okej.app/en']) {
      expect(urls.get(loc)?.versions.size, loc).toBe(3);
    }
    expect(urls.get('https://okej.app/pl/projekty/kosmische')?.versions).toEqual(
      new Map([
        ['pl', 'https://okej.app/pl/projekty/kosmische'],
        ['en', 'https://okej.app/en/projects/kosmische'],
        ['x-default', 'https://okej.app/en/projects/kosmische'],
      ])
    );

    for (const url of urls.values()) {
      for (const [lang, href] of url.versions) {
        if (lang !== 'x-default') expect(urls.get(href)?.versions, href).toEqual(url.versions);
      }
    }
    expectNotesAsPublished(urls);
  });

  it('dates notes only', async () => {
    const notes = noteUrls();
    for (const url of (await sitemapUrls()).values()) {
      expect(url.lastmod !== undefined, url.loc).toBe(notes.has(url.loc));
    }
  });
});

describe('sitemap.xml with notes the content does not have yet', () => {
  it('keeps notes in one language, and dates each translation by its own file', async () => {
    const onlyPolish = alternates('notes', { pl: 'tylko-po-polsku' });
    const translated = alternates('notes', { pl: 'przetlumaczona', en: 'translated' });
    extraNotes.push(
      fixtureNote(
        { id: 'only-polish', locale: 'pl', slug: 'tylko-po-polsku', alternates: onlyPolish },
        '2026-12-01'
      ),
      fixtureNote(
        { id: 'translated', locale: 'pl', slug: 'przetlumaczona', alternates: translated },
        '2026-12-01'
      ),
      fixtureNote(
        {
          id: 'translated',
          locale: 'en',
          slug: 'translated',
          alternates: translated,
          updated: '2026-12-08',
        },
        '2026-12-01'
      )
    );

    const urls = await sitemapUrls();
    expect(urls.get('https://okej.app/pl/notatki/tylko-po-polsku')).toEqual({
      loc: 'https://okej.app/pl/notatki/tylko-po-polsku',
      lastmod: '2026-12-01',
      versions: new Map(),
    });
    expect(urls.get('https://okej.app/pl/notatki/przetlumaczona')?.lastmod).toBe('2026-12-01');
    expect(urls.get('https://okej.app/en/notes/translated')?.lastmod).toBe('2026-12-08');
    expectNotesAsPublished(urls);
  });
});
