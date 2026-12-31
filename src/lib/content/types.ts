import type { Locale } from '#lib/i18n/locales';
import type { Alternates } from '#lib/i18n/routes';

/** Kinds of project links; the interface names them in each language. */
export type LinkKind = 'app' | 'site' | 'play';

export interface ProjectLink {
  kind: LinkKind;
  url: string;
}

/** A project in one language: its registry entry and its Markdown file. */
export interface Project {
  id: string;
  locale: Locale;
  /** Slug of the project page, the same in every language. */
  slug: string;
  name: string;
  /** Title of the project page. */
  title: string;
  category: string;
  /** One sentence for the link preview. */
  summary: string;
  about?: string;
  /** Meta description. */
  description: string;
  platforms: readonly string[];
  stack: readonly string[];
  links: readonly ProjectLink[];
  html: string;
}

export interface Note {
  id: string;
  locale: Locale;
  slug: string;
  title: string;
  description: string;
  /** YYYY-MM-DD */
  date: string;
  /** YYYY-MM-DD */
  updated?: string;
  /** Id of the project the note is about. */
  project?: string;
  html: string;
  alternates: Alternates;
}

/** The catalogue and preview shells never need the Markdown bodies in their page data. */
export type ProjectCard = Pick<
  Project,
  'id' | 'locale' | 'slug' | 'name' | 'category' | 'platforms'
>;
export type NoteCard = Pick<Note, 'id' | 'locale' | 'slug' | 'title' | 'date'>;

export interface Page {
  id: string;
  locale: Locale;
  title: string;
  description: string;
  html: string;
}
