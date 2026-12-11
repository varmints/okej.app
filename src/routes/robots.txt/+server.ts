import { site } from '#lib/site';
import type { RequestHandler } from './$types';

export const prerender = true;

export const GET: RequestHandler = () => {
  const text = [
    'User-agent: *',
    'Allow: /',
    'Disallow: /health',
    '',
    `Sitemap: ${site.url}/sitemap.xml`,
    '',
  ].join('\n');

  return new Response(text, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
};
