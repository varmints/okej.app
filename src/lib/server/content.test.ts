import { describe, expect, it } from 'vitest';
import { locales } from '#lib/i18n/locales';
import { t } from '#lib/i18n/messages';
import { href, parsePublicPath } from '#lib/i18n/routes';
import { getNote, getNotes, getPage, getProjects, isCalendarDate } from './content';

describe('content', () => {
  it('lists every project on About in catalogue order', () => {
    for (const locale of locales) {
      const html = getPage(locale, 'about').html;
      const links = [...html.matchAll(/<li><strong><a href="([^"]+)">/g)].map(match => match[1]);
      expect(links).toEqual(
        getProjects(locale).map(project => href(locale, 'projects', project.slug))
      );
    }
  });

  it('has every project in every language, in the same order', () => {
    const ids = getProjects('en').map(project => project.id);
    expect(ids.length).toBeGreaterThan(0);
    for (const locale of locales) {
      expect(getProjects(locale).map(project => project.id)).toEqual(ids);
    }
  });

  it('links every note to its existing versions', () => {
    for (const locale of locales) {
      for (const note of getNotes(locale)) {
        expect(note.alternates[locale]).toBe(href(locale, 'notes', note.slug));
        for (const [other, path] of Object.entries(note.alternates)) {
          const target = parsePublicPath(path);
          expect(target?.section, path).toBe('notes');
          expect(target?.locale).toBe(other);
          const version = target && getNote(target.locale, target.slug ?? '');
          expect(version?.id, path).toBe(note.id);
        }
      }
    }
  });

  it('lists notes newest first and ties them to known projects', () => {
    const projectIds = new Set(getProjects('en').map(project => project.id));
    for (const locale of locales) {
      const notes = getNotes(locale);
      const dates = notes.map(note => note.date);
      expect(dates).toEqual([...dates].sort().reverse());
      for (const note of notes) {
        if (note.project) expect(projectIds.has(note.project), note.id).toBe(true);
      }
    }
  });

  it('takes only days of the calendar as dates', () => {
    for (const day of ['2026-12-09', '2026-01-31', '2028-02-29']) {
      expect(isCalendarDate(day), day).toBe(true);
    }
    for (const day of ['2026-02-29', '2026-02-31', '2026-04-31', '2026-13-01', '2026-00-10']) {
      expect(isCalendarDate(day), day).toBe(false);
    }
    for (const text of ['2026-1-09', '09.12.2026', '2026-12-09T10:00', '']) {
      expect(isCalendarDate(text), text).toBe(false);
    }
  });

  it('opens external links in a new tab and keeps project navigation in the current one', () => {
    for (const locale of locales) {
      const projects = getProjects(locale);
      const synth = projects.find(project => project.id === 'kosmische');
      const link = synth?.html.match(
        /<a [^>]*href="https:\/\/kosmische\.okej\.app\/".*?<\/a>/
      )?.[0];
      expect(link).toContain('target="_blank"');
      expect(link).toContain('rel="noopener"');
      expect(link).toContain(`<span class="quiet"> (${t(locale).site.newTab})</span></a>`);
      const about = getPage(locale, 'about').html;
      expect(about).toContain(`<a href="${href(locale, 'projects', 'kosmische')}">`);
      expect(about).toMatch(/<a [^>]*target="_blank"[^>]*href="\/(pl|en)\/rss\.xml"/);
    }
  });

  it('renders Markdown to HTML', () => {
    for (const locale of locales) {
      const about = getPage(locale, 'about');
      expect(about.html).toMatch(/^<p>/);
      for (const project of getProjects(locale)) expect(project.html).toContain('<h2>');
    }
  });
});
