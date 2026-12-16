import { projectDefinitions } from '#lib/content/projects';
import { formatDate } from '#lib/i18n/format';
import { locales, type Locale } from '#lib/i18n/locales';
import { t } from '#lib/i18n/messages';
import { href, parsePublicPath, type Section } from '#lib/i18n/routes';
import type { OgImage } from '#lib/seo';
import { getNote, getNotes, getPage, getProject, getProjects } from '#lib/server/content';

/** A catalogue page as a link preview. */
export interface OgCard {
  locale: Locale;
  path: string;
  kicker: string;
  title: string;
  text: string;
  tags: readonly string[];
}

const projectNames = projectDefinitions.map(project => project.name);

/** What a card shows, apart from the page it belongs to. */
type CardContent = Omit<OgCard, 'locale' | 'path'>;

/**
 * @param locale
 * @param section
 * @returns The card of a page that is not about one entry: the home page, a list or About.
 */
function pageCard(locale: Locale, section: Section | undefined): CardContent | undefined {
  const m = t(locale);
  switch (section) {
    case undefined:
      return {
        kicker: m.nav.projects,
        title: m.home.title,
        text: m.home.lede,
        tags: projectNames,
      };
    case 'projects':
      return {
        kicker: m.home.title,
        title: m.projects.title,
        text: m.projects.description,
        tags: projectNames,
      };
    case 'notes':
      return { kicker: m.home.title, title: m.notes.title, text: m.notes.card, tags: [] };
    case 'about': {
      const page = getPage(locale, 'about');
      return { kicker: m.home.title, title: page.title, text: page.description, tags: [] };
    }
    case 'feed':
      return undefined;
  }
}

/**
 * @param locale
 * @param section
 * @param slug
 * @returns The card of a project or a note.
 */
function entryCard(
  locale: Locale,
  section: Section | undefined,
  slug: string
): CardContent | undefined {
  if (section === 'projects') {
    const project = getProject(locale, slug);
    return (
      project && {
        kicker: project.category,
        title: project.name,
        text: project.summary,
        tags: project.platforms,
      }
    );
  }

  const note = section === 'notes' ? getNote(locale, slug) : undefined;
  if (!note) return undefined;
  const project = note.project ? getProject(locale, note.project) : undefined;
  return {
    kicker: `${t(locale).notes.title} · ${formatDate(locale, note.date)}`,
    title: note.title,
    text: note.description,
    tags: project ? [project.name] : [],
  };
}

/**
 * @param path A public path, e.g. /pl/projekty/kosmische.
 * @returns The card of the page at this path, or undefined when no page has this path.
 */
export function ogCard(path: string): OgCard | undefined {
  const parsed = parsePublicPath(path);
  if (!parsed || href(parsed.locale, parsed.section, parsed.slug) !== path) return undefined;
  const { locale, section, slug } = parsed;
  const content = slug === undefined ? pageCard(locale, section) : entryCard(locale, section, slug);
  return content && { locale, path, ...content };
}

/**
 * @param path
 * @returns The card of a page that must have one; a page without a card fails the build.
 */
function requireCard(path: string): OgCard {
  const card = ogCard(path);
  if (!card) throw new Error(`There is no link preview card for ${path}`);
  return card;
}

/**
 * @param locale
 * @returns The public paths of the pages in one language.
 */
function pagePaths(locale: Locale): string[] {
  return [
    href(locale),
    href(locale, 'projects'),
    ...getProjects(locale).map(project => href(locale, 'projects', project.slug)),
    href(locale, 'notes'),
    ...getNotes(locale).map(note => href(locale, 'notes', note.slug)),
    href(locale, 'about'),
  ];
}

/** @returns The cards of every page in every language, for building their images. */
export function ogCards(): OgCard[] {
  return locales.flatMap(pagePaths).map(requireCard);
}

/**
 * @param pagePath
 * @returns Public path of the page's preview image, e.g. /og/pl/projekty/kosmische.png.
 */
export function ogImagePath(pagePath: string): string {
  return `/og${pagePath}.png`;
}

/**
 * @param imagePath The part of an image's path after /og/, e.g. pl/projekty/kosmische.png.
 * @returns The card that the image shows, or undefined when there is no such image.
 */
export function ogCardOfImage(imagePath: string): OgCard | undefined {
  const pagePath = /^(.+)\.png$/.exec(imagePath)?.[1];
  return pagePath === undefined ? undefined : ogCard(`/${pagePath}`);
}

/**
 * @param text
 * @returns The text ending with a full stop, unless it already ends a sentence.
 */
function sentence(text: string): string {
  return /[.!?…]["'”’»)]*$/u.test(text) ? text : `${text}.`;
}

/**
 * @param path Public path of a page.
 * @returns The page's link preview image; its description reads the card's title and text.
 */
export function pageImage(path: string): OgImage {
  const card = requireCard(path);
  return { path: ogImagePath(path), alt: `${sentence(card.title)} ${card.text}` };
}
