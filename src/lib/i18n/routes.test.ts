import { describe, expect, it } from 'vitest';
import {
  alternates,
  href,
  localeFromPath,
  navNumber,
  parsePublicPath,
  toInternalPath,
} from './routes';

describe('href', () => {
  it('builds public paths in each language', () => {
    expect(href('pl')).toBe('/pl');
    expect(href('en', 'about')).toBe('/en/about');
    expect(href('pl', 'about')).toBe('/pl/o-mnie');
    expect(href('pl', 'projects', 'kosmische')).toBe('/pl/projekty/kosmische');
    expect(href('en', 'notes', 'one-codebase-three-skins')).toBe(
      '/en/notes/one-codebase-three-skins'
    );
    expect(href('pl', 'feed')).toBe('/pl/rss.xml');
  });
});

describe('localeFromPath', () => {
  it('reads the language of paths inside a language version', () => {
    expect(localeFromPath('/pl')).toBe('pl');
    expect(localeFromPath('/en/projects/kosmische')).toBe('en');
  });

  it('gives null elsewhere', () => {
    expect(localeFromPath('/')).toBeNull();
    expect(localeFromPath('/plx')).toBeNull();
    expect(localeFromPath('/sitemap.xml')).toBeNull();
  });
});

describe('parsePublicPath', () => {
  it('reads the language, section and slug', () => {
    expect(parsePublicPath('/pl')).toEqual({ locale: 'pl' });
    expect(parsePublicPath('/pl/notatki')).toEqual({ locale: 'pl', section: 'notes' });
    expect(parsePublicPath('/en/rss.xml')).toEqual({ locale: 'en', section: 'feed' });
    expect(parsePublicPath('/en/notes/one-codebase-three-skins/')).toEqual({
      locale: 'en',
      section: 'notes',
      slug: 'one-codebase-three-skins',
    });
  });

  it('rejects paths that are not public paths', () => {
    const paths = [
      '/',
      '/de',
      '/health',
      '/sitemap.xml',
      '/pl/projects',
      '/en/projekty',
      '/pl//',
      '/pl/o-mnie/team',
      '/pl/rss.xml/item',
      '/pl/projekty/kosmische/extra',
    ];
    for (const path of paths) expect(parsePublicPath(path), path).toBeNull();
  });
});

describe('toInternalPath', () => {
  it('maps each language to the English route folders', () => {
    expect(toInternalPath('/pl/projekty/kosmische')).toBe('/pl/projects/kosmische');
    expect(toInternalPath('/pl/o-mnie')).toBe('/pl/about');
    expect(toInternalPath('/pl/rss.xml')).toBe('/pl/rss.xml');
    expect(toInternalPath('/en/notes')).toBe('/en/notes');
  });

  it('leaves other paths unmapped', () => {
    expect(toInternalPath('/')).toBeNull();
    expect(toInternalPath('/pl/projects/kosmische')).toBeNull();
  });
});

describe('alternates', () => {
  it('lists every language when the slug is shared', () => {
    expect(alternates()).toEqual({ pl: '/pl', en: '/en' });
    expect(alternates('projects', 'kosmische')).toEqual({
      pl: '/pl/projekty/kosmische',
      en: '/en/projects/kosmische',
    });
  });

  it('lists only the languages that have the page', () => {
    expect(alternates('notes', { en: 'english-only' })).toEqual({ en: '/en/notes/english-only' });
  });
});

describe('navNumber', () => {
  it('numbers the sections as the main navigation does', () => {
    expect(navNumber('projects')).toBe('01');
    expect(navNumber('notes')).toBe('02');
    expect(navNumber('about')).toBe('03');
  });
});
