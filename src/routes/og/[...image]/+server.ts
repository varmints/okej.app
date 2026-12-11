import { error } from '@sveltejs/kit';
import { ogCardOfImage, ogCards, ogImagePath } from '#lib/server/og/cards';
import { renderOgCard } from '#lib/server/og/render';
import type { EntryGenerator, RequestHandler } from './$types';

// The link preview images are drawn while the site is built; the server never draws one.
export const prerender = true;

export const entries: EntryGenerator = () =>
  ogCards().map(card => ({ image: ogImagePath(card.path).slice('/og/'.length) }));

export const GET: RequestHandler = async ({ params }) => {
  const card = ogCardOfImage(params.image);
  if (!card) error(404);
  return new Response(await renderOgCard(card), { headers: { 'content-type': 'image/png' } });
};
