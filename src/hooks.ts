import type { Reroute } from '@sveltejs/kit/hooks';
import { toInternalPath } from '#lib/i18n/routes';

// Public paths use each language's words (/pl/projekty/…); the route folders use English ones.
export const reroute: Reroute = ({ url }) => toInternalPath(url.pathname) ?? undefined;
