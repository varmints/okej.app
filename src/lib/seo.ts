import { localeInfo, type Locale } from './i18n/locales';
import { href, type Alternates } from './i18n/routes';
import { site } from './site';

/** A JSON-LD object (https://schema.org). */
export type JsonLd = Record<string, unknown>;

/** A page's link preview image: its public path and a description of what it shows. */
export interface OgImage {
  path: string;
  alt: string;
}

/** Size of the link preview images, as Open Graph recommends it. */
export const ogImageSize = { width: 1200, height: 630 } as const;

/** What a page tells search engines and link previews; Seo.svelte renders it. */
export interface PageMeta {
  locale: Locale;
  /** Page title; the document title adds " · okej.app". */
  title: string;
  /** Document title used as it is, for the home pages. */
  fullTitle?: string;
  description: string;
  /** Public path of the page, for the canonical URL. */
  path: string;
  /** Public paths of the page's language versions, for hreflang. */
  alternates: Alternates;
  type?: 'website' | 'article';
  /** YYYY-MM-DD */
  published?: string;
  /** YYYY-MM-DD */
  modified?: string;
  jsonLd?: JsonLd[];
  /** The link preview image; pages without one get a small text preview. */
  image?: OgImage;
  noindex?: boolean;
}

/** One step of a breadcrumb trail. */
export interface Crumb {
  name: string;
  path: string;
}

/**
 * @param path
 * @returns The absolute URL of a path on the production site.
 */
export function absoluteUrl(path: string): string {
  return new URL(path, site.url).href;
}

/**
 * @param meta
 * @returns The text of the page's title element.
 */
export function documentTitle(meta: PageMeta): string {
  return meta.fullTitle ?? `${meta.title} · ${site.name}`;
}

/**
 * @param data
 * @returns JSON that is safe inside a script element.
 */
export function serializeJsonLd(data: JsonLd | readonly JsonLd[]): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

/**
 * @param locale Language of the page; the person's url is the about page in that language.
 * @returns The person who publishes the site, or okej.app while site.authorName is empty. Every
 *   language version names the same node, so its `@id` does not depend on the language.
 */
export function publisher(locale: Locale): JsonLd {
  const profiles = [site.github, site.linkedin].filter(Boolean);
  const sameAs = profiles.length ? { sameAs: profiles } : {};
  return site.authorName
    ? {
        '@type': 'Person',
        '@id': `${site.url}/#author`,
        name: site.authorName,
        url: absoluteUrl(href(locale, 'about')),
        ...sameAs,
      }
    : {
        '@type': 'Organization',
        '@id': `${site.url}/#publisher`,
        name: site.name,
        url: `${site.url}/`,
        ...sameAs,
      };
}

/**
 * @param locale
 * @param description
 * @returns WebSite data for a home page; it gives search results the site's name. Google reads it
 *   only on okej.app/, the home page of the domain, and asks for the same data on the home
 *   pages of the language versions.
 */
export function websiteJsonLd(locale: Locale, description: string): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: site.name,
    url: `${site.url}/`,
    inLanguage: localeInfo[locale].tag,
    description,
    publisher: publisher(locale),
  };
}

/**
 * @param locale
 * @param path Public path of the about page.
 * @returns ProfilePage data for the about page, whose main entity is the author; null while
 *   site.authorName is empty and the site names no one.
 */
export function profilePageJsonLd(locale: Locale, path: string): JsonLd | null {
  if (!site.authorName) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: absoluteUrl(path),
    inLanguage: localeInfo[locale].tag,
    mainEntity: publisher(locale),
  };
}

/**
 * @param crumbs The trail from the home page to the current page.
 * @returns BreadcrumbList data.
 */
export function breadcrumbJsonLd(crumbs: readonly Crumb[]): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  };
}

export interface ArticleFacts {
  locale: Locale;
  title: string;
  description: string;
  path: string;
  published: string;
  modified?: string;
  /** Public path of the note's link preview image. */
  image?: string;
}

/**
 * @param article
 * @returns BlogPosting data for a note.
 */
export function articleJsonLd(article: ArticleFacts): JsonLd {
  const url = absoluteUrl(article.path);
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.title,
    description: article.description,
    url,
    mainEntityOfPage: url,
    inLanguage: localeInfo[article.locale].tag,
    datePublished: article.published,
    dateModified: article.modified ?? article.published,
    ...(article.image ? { image: absoluteUrl(article.image) } : {}),
    author: publisher(article.locale),
    publisher: publisher(article.locale),
    isPartOf: { '@type': 'WebSite', name: site.name, url: `${site.url}/` },
  };
}

/**
 * @param locale
 * @returns The first crumb of every trail: the home page of that language.
 */
export function homeCrumb(locale: Locale): Crumb {
  return { name: site.name, path: href(locale) };
}
