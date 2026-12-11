import { describe, expect, it } from 'vitest';
import { GET as sitemap } from '../../../routes/sitemap.xml/+server';
import { moduleCode, projectDefinitions } from '#lib/content/projects';
import { formatDate } from '#lib/i18n/format';
import { locales } from '#lib/i18n/locales';
import { href } from '#lib/i18n/routes';
import { getNotes, getProject, getProjects } from '#lib/server/content';
import { ogCard, ogCardOfImage, ogCards, ogImagePath, pageImage } from './cards';

describe('link preview cards', () => {
  it('cover exactly the pages of the sitemap', async () => {
    const xml = await (await sitemap({} as never)).text();
    const pages = [...xml.matchAll(/<loc>https:\/\/okej\.app([^<]+)<\/loc>/g)].map(
      match => match[1]
    );
    const paths = ogCards().map(card => card.path);

    expect(new Set(paths).size).toBe(paths.length);
    expect([...paths].sort()).toEqual([...pages].sort());
  });

  it('belong only to pages', () => {
    for (const path of [
      '/',
      '/pl/',
      '/xx',
      '/pl/projects',
      '/en/projekty',
      '/pl/projekty/nie-ma',
      '/pl/notatki/nie-ma',
      '/pl/rss.xml',
      '/pl/o-mnie/kontakt',
    ]) {
      expect(ogCard(path), path).toBeUndefined();
    }
  });

  it('show each project as its module', () => {
    for (const locale of locales) {
      for (const project of getProjects(locale)) {
        const card = ogCard(href(locale, 'projects', project.slug));
        expect(card).toMatchObject({
          locale,
          kicker: project.category,
          code: moduleCode(project.id),
          title: project.name,
          text: project.summary,
          color: project.color,
          knobs: project.knobs,
          tags: project.platforms.map(label => ({ label })),
        });
      }
    }
  });

  it('date each note and name its project', () => {
    for (const locale of locales) {
      for (const note of getNotes(locale)) {
        const card = ogCard(href(locale, 'notes', note.slug));
        const project = note.project ? getProject(locale, note.project) : undefined;
        expect(card?.title).toBe(note.title);
        expect(card?.kicker).toContain(formatDate(locale, note.date));
        expect(card?.color).toBe(project?.color);
        expect(card?.tags).toEqual(project ? [{ label: project.name, color: project.color }] : []);
      }
    }
  });

  it('give the pages about all projects a stripe of every module', () => {
    const colors = projectDefinitions.map(project => project.color);
    for (const locale of locales) {
      expect(ogCard(href(locale))?.stripe).toEqual(colors);
      expect(ogCard(href(locale, 'projects'))?.stripe).toEqual(colors);
    }
  });
});

describe('link preview images', () => {
  it('are named after the page', () => {
    expect(ogImagePath('/pl')).toBe('/og/pl.png');
    expect(ogImagePath('/pl/projekty/kosmische')).toBe('/og/pl/projekty/kosmische.png');
    expect(ogCardOfImage('pl/projekty/kosmische.png')?.path).toBe('/pl/projekty/kosmische');
    expect(ogCardOfImage('en.png')?.path).toBe('/en');
    expect(ogCardOfImage('pl/projekty/kosmische')).toBeUndefined();
    expect(ogCardOfImage('pl/projekty/nie-ma.png')).toBeUndefined();
  });

  it('are described by the title and the text of the card', () => {
    const kosmische = pageImage('/pl/projekty/kosmische');
    expect(kosmische.path).toBe('/og/pl/projekty/kosmische.png');
    expect(kosmische.alt).toMatch(/^Kosmische\. Dwa oscylatory/);

    for (const card of ogCards()) {
      const { alt } = pageImage(card.path);
      expect(alt.startsWith(card.title), card.path).toBe(true);
      expect(alt.endsWith(card.text), card.path).toBe(true);
      expect(alt).not.toMatch(/[.!?…]["'”’»)]*\.\s/u);
    }
  });

  it('fail the build for a page without a card', () => {
    expect(() => pageImage('/pl/projekty/nie-ma')).toThrow('/pl/projekty/nie-ma');
  });
});
