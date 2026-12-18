import { describe, expect, it } from 'vitest';
import { href } from './i18n/routes';
import { articleJsonLd, profilePageJsonLd, publisher, websiteJsonLd } from './seo';
import { site } from './site';

describe('publisher', () => {
  it('links the about page in the language of the page and keeps one @id', () => {
    const pl = publisher('pl');
    const en = publisher('en');
    expect(pl.url).toBe(`${site.url}/pl/o-mnie`);
    expect(en.url).toBe(`${site.url}/en/about`);
    expect(pl['@id']).toBe(en['@id']);
  });
});

describe('profilePageJsonLd', () => {
  it('makes the author the main entity of the about page', () => {
    const profile = profilePageJsonLd('pl', href('pl', 'about'));
    expect(profile?.['@type']).toBe('ProfilePage');
    expect(profile?.url).toBe(`${site.url}/pl/o-mnie`);
    expect(profile?.mainEntity).toEqual(publisher('pl'));
  });
});

describe('structured data', () => {
  it('names the same publisher on the home page and in notes', () => {
    const website = websiteJsonLd('pl', 'opis');
    const note = articleJsonLd({
      locale: 'pl',
      title: 'Tytuł',
      description: 'opis',
      path: '/pl/notatki/x',
      published: '2026-01-01',
    });
    expect(website.url).toBe(`${site.url}/`);
    expect(note.author).toEqual(website.publisher);
    expect(note.publisher).toEqual(website.publisher);
  });
});
