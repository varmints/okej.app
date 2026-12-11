import { error } from '@sveltejs/kit';
import { toInternalPath } from '#lib/i18n/routes';
import type { LayoutLoad } from './$types';

// A route path with another language's words (/pl/projects) is not a page of the site.
export const load: LayoutLoad = ({ params, url }) => {
  if (toInternalPath(url.pathname) === null) error(404);
  return { locale: params.lang };
};
