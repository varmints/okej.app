import { fallbackLocale } from '#lib/i18n/locales';
import { t } from '#lib/i18n/messages';
import { href } from '#lib/i18n/routes';
import { websiteJsonLd, type PageMeta } from '#lib/seo';
import { pageImage } from '#lib/server/og/cards';
import type { PageServerLoad } from './$types';

// okej.app/ sends visitors to their language. It is the home page of the domain, the only page
// Google reads the site's name from, so it carries the WebSite data of the home page in the fallback
// language and may be indexed: a noindex would keep Google from reading it, and from following the
// redirect. A link to it gets the preview of that home page.
export const load: PageServerLoad = () => ({
  meta: {
    locale: fallbackLocale,
    title: 'okej.app',
    fullTitle: 'okej.app',
    description: t(fallbackLocale).site.description,
    path: '/',
    alternates: {},
    jsonLd: [websiteJsonLd(fallbackLocale, t(fallbackLocale).site.description)],
    image: pageImage(href(fallbackLocale)),
  } satisfies PageMeta,
});
