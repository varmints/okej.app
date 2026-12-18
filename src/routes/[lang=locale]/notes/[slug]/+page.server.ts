import { error } from '@sveltejs/kit';
import { t } from '#lib/i18n/messages';
import { href } from '#lib/i18n/routes';
import { articleJsonLd, breadcrumbJsonLd, homeCrumb, type Crumb, type PageMeta } from '#lib/seo';
import { getNote, getNotes, getProject } from '#lib/server/content';
import { pageImage } from '#lib/server/og/cards';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ params }) => {
  const locale = params.lang;
  const note = getNote(locale, params.slug);
  if (!note) error(404);

  const m = t(locale);
  const path = href(locale, 'notes', note.slug);
  // The notes come newest first.
  const notes = getNotes(locale);
  const index = notes.indexOf(note);
  const link = ({ slug, title }: { slug: string; title: string }) => ({ slug, title });
  const newer = index > 0 ? link(notes[index - 1]) : undefined;
  const older = index < notes.length - 1 ? link(notes[index + 1]) : undefined;
  const crumbs: Crumb[] = [
    homeCrumb(locale),
    { name: m.notes.title, path: href(locale, 'notes') },
    { name: note.title, path },
  ];
  const image = pageImage(path);
  const article = {
    locale,
    title: note.title,
    description: note.description,
    path,
    published: note.date,
    ...(note.updated ? { modified: note.updated } : {}),
    image: image.path,
  };

  return {
    note,
    project: note.project ? getProject(locale, note.project) : undefined,
    older,
    newer,
    crumbs,
    meta: {
      ...article,
      type: 'article',
      alternates: note.alternates,
      jsonLd: [articleJsonLd(article), breadcrumbJsonLd(crumbs)],
      image,
    } satisfies PageMeta,
  };
};
