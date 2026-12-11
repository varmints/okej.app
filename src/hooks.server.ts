import type { Handle } from '@sveltejs/kit/hooks';
import { fallbackLocale } from '#lib/i18n/locales';
import { localeFromPath } from '#lib/i18n/routes';

/**
 * Fonts of the first screen, Latin subset: Fraunces for text, Barlow Condensed for headings.
 * SvelteKit names each font by its source file, without the hash of the built one.
 */
const firstScreenFonts = /\/(?:fraunces-latin-full|barlow-condensed-latin-700)-normal\.woff2$/;

export const handle: Handle = ({ event, resolve }) => {
  const lang = localeFromPath(event.url.pathname) ?? fallbackLocale;
  return resolve(event, {
    transformPageChunk: ({ html }) => html.replace('%lang%', lang),
    preload: input =>
      input.type === 'css' || (input.type === 'font' && firstScreenFonts.test(input.filename)),
  });
};
