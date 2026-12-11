import { defineParams } from '@sveltejs/kit/params';
// `vite build` also imports this file with Node itself, which needs the file extension.
import { isLocale } from '#lib/i18n/locales.ts';

/** Matchers of route parameters, e.g. [lang=locale]. */
export const params = defineParams({
  locale: param => (isLocale(param) ? param : undefined),
});
