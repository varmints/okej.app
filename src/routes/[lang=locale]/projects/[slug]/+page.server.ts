import { error } from '@sveltejs/kit';
import { t } from '#lib/i18n/messages';
import { alternates, href } from '#lib/i18n/routes';
import { breadcrumbJsonLd, homeCrumb, type Crumb, type PageMeta } from '#lib/seo';
import { getProject, getProjectNotes } from '#lib/server/content';
import { pageImage } from '#lib/server/og/cards';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ params }) => {
  const locale = params.lang;
  const project = getProject(locale, params.slug);
  if (!project) error(404);

  const m = t(locale);
  const path = href(locale, 'projects', project.slug);
  const crumbs: Crumb[] = [
    homeCrumb(locale),
    { name: m.projects.title, path: href(locale, 'projects') },
    { name: project.name, path },
  ];

  return {
    project,
    notes: getProjectNotes(locale, project.id),
    crumbs,
    meta: {
      locale,
      title: project.title,
      description: project.description,
      path,
      alternates: alternates('projects', project.slug),
      jsonLd: [breadcrumbJsonLd(crumbs)],
      image: pageImage(path),
    } satisfies PageMeta,
  };
};
