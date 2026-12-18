import { alternates, href } from '#lib/i18n/routes';
import {
  breadcrumbJsonLd,
  homeCrumb,
  profilePageJsonLd,
  type Crumb,
  type PageMeta,
} from '#lib/seo';
import { getNotes, getPage } from '#lib/server/content';
import { pageImage } from '#lib/server/og/cards';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ params }) => {
  const locale = params.lang;
  const page = getPage(locale, 'about');
  const path = href(locale, 'about');
  const crumbs: Crumb[] = [homeCrumb(locale), { name: page.title, path }];
  const notes = getNotes(locale);
  const profile = profilePageJsonLd(locale, path);
  return {
    page,
    crumbs,
    notes: notes.slice(0, 4),
    noteCount: notes.length,
    meta: {
      locale,
      title: page.title,
      description: page.description,
      path,
      alternates: alternates('about'),
      jsonLd: [...(profile ? [profile] : []), breadcrumbJsonLd(crumbs)],
      image: pageImage(path),
    } satisfies PageMeta,
  };
};
