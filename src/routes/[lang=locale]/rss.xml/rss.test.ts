import { describe, expect, it } from 'vitest';
import { getNotes } from '#lib/server/content';
import { GET, prerender } from './+server';

/**
 * @param headers Headers of the request.
 * @returns The server's answer to a request for the Polish feed.
 */
async function polishFeed(headers: Record<string, string> = {}): Promise<Response> {
  const request = new Request('https://okej.app/pl/rss.xml', { headers });
  return GET({ params: { lang: 'pl' }, request } as never);
}

describe('rss.xml', () => {
  it('lists the notes of one language with their full text', async () => {
    const response = await polishFeed();
    const xml = await response.text();

    expect(response.headers.get('content-type')).toBe('application/rss+xml; charset=utf-8');
    expect(xml).toContain('<language>pl-PL</language>');
    expect(xml).toContain(
      '<atom:link href="https://okej.app/pl/rss.xml" rel="self" type="application/rss+xml"/>'
    );
    expect(xml.match(/<item>/g)).toHaveLength(getNotes('pl').length);
    for (const note of getNotes('pl')) {
      expect(xml).toContain(`<link>https://okej.app/pl/notatki/${note.slug}</link>`);
    }
    expect(xml).not.toContain('https://okej.app/en/');
    expect(xml).toContain('<content:encoded><![CDATA[<p>');
    // The site hides this text with its styles; a feed reader would show it.
    expect(xml).not.toContain('class="quiet"');
  });

  it('is made by the server, which sends its content type', () => {
    // Node would send a prerendered rss.xml as text/xml.
    expect(prerender).toBe(false);
  });

  it('answers 304 to a reader that already has this version', async () => {
    const etag = (await polishFeed()).headers.get('etag') ?? '';
    expect(etag).toMatch(/^"[^"]+-pl"$/);

    for (const ifNoneMatch of [etag, `W/${etag}`, `"other", ${etag}`, '*']) {
      const response = await polishFeed({ 'if-none-match': ifNoneMatch });
      expect(response.status, ifNoneMatch).toBe(304);
      expect(response.headers.get('etag')).toBe(etag);
      expect(await response.text()).toBe('');
    }
    expect((await polishFeed({ 'if-none-match': '"other"' })).status).toBe(200);
  });
});
