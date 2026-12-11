import { t } from '#lib/i18n/messages';
import { alternates, href } from '#lib/i18n/routes';
import { websiteJsonLd, type PageMeta } from '#lib/seo';
import { getNotes, getProjects } from '#lib/server/content';
import { pageImage } from '#lib/server/og/cards';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ params }) => {
  const locale = params.lang;
  const m = t(locale);
  const notes = getNotes(locale);
  return {
    projects: getProjects(locale),
    notes: notes.slice(0, 4),
    noteCount: notes.length,
    meta: {
      locale,
      title: m.home.title,
      fullTitle: m.site.homeTitle,
      description: m.site.description,
      path: href(locale),
      alternates: alternates(),
      jsonLd: [websiteJsonLd(locale, m.site.description)],
      image: pageImage(href(locale)),
    } satisfies PageMeta,
  };
};
