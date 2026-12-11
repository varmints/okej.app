import { json } from '@sveltejs/kit';
import { version } from '$app/env';
import type { RequestHandler } from './$types';

// Answered by the Node server on every request: scripts/deploy.ps1 waits until it reports the
// build it has just uploaded.
export const prerender = false;

export const GET: RequestHandler = () =>
  json({ ok: true, build: version }, { headers: { 'cache-control': 'no-store' } });
