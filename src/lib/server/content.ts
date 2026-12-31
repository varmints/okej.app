import { dev } from '$app/env';
import { Marked, Renderer, type Tokens } from 'marked';
import { parse as parseYaml } from 'yaml';
import { projectDefinitions, type ProjectDefinition } from '#lib/content/projects';
import type { Note, Page, Project } from '#lib/content/types';
import { isLocale, locales, type Locale } from '#lib/i18n/locales';
import { t } from '#lib/i18n/messages';
import { alternates, href } from '#lib/i18n/routes';
import { site } from '#lib/site';

/* Markdown with YAML front matter: src/content/<kind>/<id>/<locale>.md. The files are read when
   the site is built; a missing file or field fails the build with the file's name. */
const projectFiles = import.meta.glob<string>('/src/content/projects/*/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});
const noteFiles = import.meta.glob<string>('/src/content/notes/*/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});
const pageFiles = import.meta.glob<string>('/src/content/pages/*/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});

const markdown = new Marked({ gfm: true });
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const datePattern = /^\d{4}-\d{2}-\d{2}$/;

/** Full pages and their previews share the same Markdown links. */
class ArticleRenderer extends Renderer {
  constructor(private readonly locale: Locale) {
    super();
  }

  /**
   * @param token
   * @returns Marked's original link with a new tab for external sites and XML documents. Its
   *   name says so to screen readers, as NewTab.svelte does.
   */
  override link(token: Tokens.Link): string {
    const url = URL.parse(token.href, site.url);
    if (!url || !['https:', 'http:'].includes(url.protocol)) return super.link(token);
    if (url.origin === site.url && !url.pathname.endsWith('.xml')) return super.link(token);
    const hint = `<span class="quiet"> (${t(this.locale).site.newTab})</span>`;
    return super
      .link(token)
      .replace(/^<a /, '<a target="_blank" rel="noopener" ')
      .replace(/<\/a>$/, `${hint}</a>`);
  }
}

/** One Markdown file: its place, its front matter and its body as HTML. */
interface Source {
  file: string;
  id: string;
  locale: Locale;
  data: Readonly<Record<string, unknown>>;
  html: string;
}

/**
 * @param file
 * @param message
 */
function fail(file: string, message: string): never {
  throw new Error(`${file}: ${message}`);
}

/**
 * @param file
 * @param raw
 * @returns The file's front matter and its body rendered to HTML.
 */
function readSource(file: string, raw: string): Source {
  const [, id, locale] = /\/([^/]+)\/([^/]+)\.md$/.exec(file) ?? [];
  if (!id || !isLocale(locale)) {
    fail(file, `expected <id>/<locale>.md with locale ${locales.join(' or ')}`);
  }

  const parts = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)([\s\S]*)$/.exec(raw);
  if (!parts) fail(file, 'expected YAML front matter between two --- lines');
  const [, frontMatter = '', body = ''] = parts;

  const data: unknown = parseYaml(frontMatter);
  if (typeof data !== 'object' || data === null || Array.isArray(data)) {
    fail(file, 'the front matter must be a YAML mapping');
  }

  const content = file.endsWith(`/pages/about/${locale}.md`)
    ? body.replace(/^\{\{projects\}\}$/m, () => projectList(locale))
    : body;
  return {
    file,
    id,
    locale,
    data: data as Record<string, unknown>,
    html: markdown.parse(content, { async: false, renderer: new ArticleRenderer(locale) }),
  };
}

/**
 * @param files
 * @returns The sources of all files.
 */
function readSources(files: Record<string, string>): Source[] {
  return Object.entries(files).map(([file, raw]) => readSource(file, raw));
}

/**
 * @param source
 * @param allowed
 */
function checkKeys(source: Source, allowed: readonly string[]): void {
  const unknown = Object.keys(source.data).filter(key => !allowed.includes(key));
  if (unknown.length > 0) fail(source.file, `unknown front matter keys: ${unknown.join(', ')}`);
}

/**
 * @param source
 * @param key
 * @returns The trimmed text of a required field.
 */
function text(source: Source, key: string): string {
  const value = source.data[key];
  if (typeof value !== 'string' || value.trim() === '') {
    fail(source.file, `"${key}" must be a non-empty text`);
  }
  return value.trim();
}

/**
 * Date.parse alone is not enough: it reads 2026-02-31 as 3 March.
 * @param value
 * @returns Whether the text is a day of the calendar written as YYYY-MM-DD.
 */
export function isCalendarDate(value: string): boolean {
  if (!datePattern.test(value)) return false;
  const day = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(day.getTime()) && day.toISOString().slice(0, 10) === value;
}

/**
 * @param source
 * @param key
 * @returns The date of a required field, as YYYY-MM-DD.
 */
function date(source: Source, key: string): string {
  const value = text(source, key);
  if (!isCalendarDate(value)) {
    fail(source.file, `"${key}" must be a day of the calendar written as YYYY-MM-DD`);
  }
  return value;
}

const projectKeys = ['title', 'category', 'summary', 'description', 'about'];

/**
 * @param definition
 * @param source
 * @returns The project in the source's language.
 */
function toProject(definition: ProjectDefinition, source: Source): Project {
  checkKeys(source, projectKeys);
  return {
    id: definition.id,
    locale: source.locale,
    slug: definition.id,
    name: definition.name,
    title: text(source, 'title'),
    category: text(source, 'category'),
    summary: text(source, 'summary'),
    ...(source.data.about === undefined ? {} : { about: text(source, 'about') }),
    description: text(source, 'description'),
    platforms: definition.platforms,
    stack: definition.stack,
    links: definition.links,
    html: source.html,
  };
}

/** @returns The projects in each language, in the registry's order. */
function loadProjects(): ReadonlyMap<Locale, readonly Project[]> {
  const sources = readSources(projectFiles);
  for (const source of sources) {
    if (!projectDefinitions.some(definition => definition.id === source.id)) {
      fail(source.file, `there is no project "${source.id}" in src/lib/content/projects.ts`);
    }
  }
  for (const definition of projectDefinitions) {
    if (!slugPattern.test(definition.id)) {
      throw new Error(`Project id "${definition.id}" must be lowercase words joined by hyphens`);
    }
  }

  return new Map(
    locales.map(locale => [
      locale,
      projectDefinitions.map(definition => {
        const source = sources.find(item => item.id === definition.id && item.locale === locale);
        if (!source) throw new Error(`Missing src/content/projects/${definition.id}/${locale}.md`);
        return toProject(definition, source);
      }),
    ])
  );
}

const noteKeys = ['title', 'slug', 'description', 'date', 'updated', 'project', 'draft'];

/**
 * @param source
 * @param slugs The note's slug in each language.
 * @returns The note in the source's language.
 */
function toNote(source: Source, slugs: Partial<Record<Locale, string>>): Note {
  const project = source.data.project === undefined ? undefined : text(source, 'project');
  if (project !== undefined && !projectDefinitions.some(definition => definition.id === project)) {
    fail(
      source.file,
      `"project" must be one of ${projectDefinitions.map(item => item.id).join(', ')}`
    );
  }
  const updated = source.data.updated === undefined ? undefined : date(source, 'updated');

  return {
    id: source.id,
    locale: source.locale,
    slug: text(source, 'slug'),
    title: text(source, 'title'),
    description: text(source, 'description'),
    date: date(source, 'date'),
    ...(updated ? { updated } : {}),
    ...(project ? { project } : {}),
    html: source.html,
    alternates: alternates('notes', slugs),
  };
}

/**
 * @param notes
 */
function checkUniqueSlugs(notes: readonly Note[]): void {
  for (const locale of locales) {
    const seen = new Set<string>();
    for (const note of notes.filter(item => item.locale === locale)) {
      if (seen.has(note.slug)) throw new Error(`Two ${locale} notes use the slug "${note.slug}"`);
      seen.add(note.slug);
    }
  }
}

/** @returns Published notes (drafts too while developing), newest first. */
function loadNotes(): readonly Note[] {
  const sources = readSources(noteFiles);
  const slugs = new Map<string, Partial<Record<Locale, string>>>();

  for (const source of sources) {
    checkKeys(source, noteKeys);
    if (source.data.draft !== undefined && typeof source.data.draft !== 'boolean') {
      fail(source.file, '"draft" must be true or false');
    }
    const slug = text(source, 'slug');
    if (!slugPattern.test(slug))
      fail(source.file, '"slug" must be lowercase words joined by hyphens');
    slugs.set(source.id, { ...slugs.get(source.id), [source.locale]: slug });
  }

  const visible = sources.filter(source => dev || source.data.draft !== true);
  const notes = visible.map(source => {
    const published = visible.filter(item => item.id === source.id);
    const publishedSlugs = Object.fromEntries(
      published.map(item => [item.locale, slugs.get(item.id)?.[item.locale]])
    ) as Partial<Record<Locale, string>>;
    return toNote(source, publishedSlugs);
  });
  checkUniqueSlugs(notes);

  return notes.sort((a, b) => b.date.localeCompare(a.date) || a.id.localeCompare(b.id));
}

const pageKeys = ['title', 'description'];

/**
 * @param locale
 * @returns The About page's Markdown list in catalogue order.
 */
function projectList(locale: Locale): string {
  return getProjects(locale)
    .map(project => {
      const path = href(locale, 'projects', project.slug);
      return `- **[${project.name}](${path})** – ${project.about ?? project.summary}`;
    })
    .join('\n');
}

/** @returns The standalone pages, such as About, in each language. */
function loadPages(): readonly Page[] {
  return readSources(pageFiles).map(source => {
    checkKeys(source, pageKeys);
    return {
      id: source.id,
      locale: source.locale,
      title: text(source, 'title'),
      description: text(source, 'description'),
      html: source.html,
    };
  });
}

const projects = loadProjects();
const notes = loadNotes();
const pages = loadPages();

/**
 * @param locale
 * @returns All projects, in catalogue order.
 */
export function getProjects(locale: Locale): readonly Project[] {
  return projects.get(locale) ?? [];
}

/**
 * @param locale
 * @param slug
 * @returns The project with this slug, if there is one.
 */
export function getProject(locale: Locale, slug: string): Project | undefined {
  return getProjects(locale).find(project => project.slug === slug);
}

/**
 * @param locale
 * @returns The notes in this language, newest first.
 */
export function getNotes(locale: Locale): readonly Note[] {
  return notes.filter(note => note.locale === locale);
}

/**
 * @param locale
 * @param slug
 * @returns The note with this slug, if there is one.
 */
export function getNote(locale: Locale, slug: string): Note | undefined {
  return notes.find(note => note.locale === locale && note.slug === slug);
}

/**
 * @param locale
 * @param projectId
 * @returns The notes about one project, newest first.
 */
export function getProjectNotes(locale: Locale, projectId: string): readonly Note[] {
  return getNotes(locale).filter(note => note.project === projectId);
}

/**
 * @param locale
 * @param id Folder name in src/content/pages.
 * @returns The page; a missing page fails the build.
 */
export function getPage(locale: Locale, id: string): Page {
  const page = pages.find(item => item.id === id && item.locale === locale);
  if (!page) throw new Error(`Missing src/content/pages/${id}/${locale}.md`);
  return page;
}
