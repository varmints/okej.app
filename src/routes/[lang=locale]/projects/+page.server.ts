import { t } from '#lib/i18n/messages';
import { alternates, href } from '#lib/i18n/routes';
import { breadcrumbJsonLd, homeCrumb, type Crumb, type PageMeta } from '#lib/seo';
import { getProjects } from '#lib/server/content';
import { pageImage } from '#lib/server/og/cards';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ params }) => {
  const locale = params.lang;
  const m = t(locale);
  const path = href(locale, 'projects');
  const crumbs: Crumb[] = [homeCrumb(locale), { name: m.projects.title, path }];
  return {
    projects: getProjects(locale),
    crumbs,
    meta: {
      locale,
      title: m.projects.title,
      description: m.projects.description,
      path,
      alternates: alternates('projects'),
      jsonLd: [breadcrumbJsonLd(crumbs)],
      image: pageImage(path),
    } satisfies PageMeta,
  };
};
