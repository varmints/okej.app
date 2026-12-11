import { t } from '#lib/i18n/messages';
import { alternates, href } from '#lib/i18n/routes';
import { breadcrumbJsonLd, homeCrumb, type Crumb, type PageMeta } from '#lib/seo';
import { getNotes } from '#lib/server/content';
import { pageImage } from '#lib/server/og/cards';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ params }) => {
  const locale = params.lang;
  const m = t(locale);
  const path = href(locale, 'notes');
  const crumbs: Crumb[] = [homeCrumb(locale), { name: m.notes.title, path }];
  return {
    notes: getNotes(locale),
    crumbs,
    meta: {
      locale,
      title: m.notes.title,
      description: m.notes.description,
      path,
      alternates: alternates('notes'),
      jsonLd: [breadcrumbJsonLd(crumbs)],
      image: pageImage(path),
    } satisfies PageMeta,
  };
};
