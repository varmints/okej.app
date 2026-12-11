import { fallbackLocale } from '#lib/i18n/locales';
import { t } from '#lib/i18n/messages';
import { href } from '#lib/i18n/routes';
import type { PageMeta } from '#lib/seo';
import { pageImage } from '#lib/server/og/cards';
import type { PageServerLoad } from './$types';

// okej.app/ only sends visitors to their language, so search engines should not list it. A link
// to it still gets a preview: the image of the home page in the fallback language.
export const load: PageServerLoad = () => ({
  meta: {
    locale: fallbackLocale,
    title: 'okej.app',
    fullTitle: 'okej.app',
    description: t(fallbackLocale).site.description,
    path: '/',
    alternates: {},
    image: pageImage(href(fallbackLocale)),
    noindex: true,
  } satisfies PageMeta,
});
