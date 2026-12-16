import { readFile } from 'node:fs/promises';
import type { SatoriNode } from 'satori';
import { describe, expect, it } from 'vitest';
import { ogImageSize } from '#lib/seo';
import { ogCards } from './cards';
import { ogCardSvg, palette, renderOgCard } from './render';

/**
 * @param node
 * @returns The bottom edge of the node's box.
 */
const bottom = (node: SatoriNode): number => node.top + node.height;

describe('renderOgCard', () => {
  it('draws a PNG of the Open Graph size', async () => {
    const [card] = ogCards();
    expect(card).toBeDefined();
    const png = await renderOgCard(card);
    const header = new DataView(png.buffer);

    expect([...png.subarray(0, 8)]).toEqual([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    expect({ width: header.getUint32(16), height: header.getUint32(20) }).toEqual(ogImageSize);
  });

  it('fits the text of every card above its footer', async () => {
    for (const card of ogCards()) {
      const boxes = new Map<string, SatoriNode>();
      await ogCardSvg(card, node => {
        if (typeof node.key === 'string') boxes.set(node.key, node);
      });
      const [panel, title, text, footer] = ['panel', 'title', 'text', 'footer'].map(key =>
        boxes.get(key)
      );

      expect(panel && title && text && footer, card.path).toBeTruthy();
      expect(panel!.left + panel!.width, card.path).toBeLessThanOrEqual(ogImageSize.width);
      expect(bottom(panel!), card.path).toBeLessThanOrEqual(ogImageSize.height);
      expect(bottom(title!), card.path).toBeLessThan(text!.top);
      expect(bottom(text!) + 24, card.path).toBeLessThanOrEqual(footer!.top);
      expect(bottom(footer!) + 30, card.path).toBeLessThanOrEqual(bottom(panel!));
    }
  }, 60_000);

  it('places the logo above the title', async () => {
    const [card] = ogCards();
    expect(card).toBeDefined();
    const boxes = new Map<string, SatoriNode>();
    await ogCardSvg(card, node => {
      if (typeof node.key === 'string') boxes.set(node.key, node);
    });
    const mark = boxes.get('mark');
    const title = boxes.get('title');
    expect(mark && title).toBeTruthy();
    expect(bottom(mark!)).toBeLessThan(title!.top);
  });

  it('uses the colors of the site', async () => {
    const css = await readFile('src/routes/layout.css', 'utf8');
    for (const [name, value] of Object.entries(palette)) {
      expect(css).toContain(`--${name}: ${value};`);
    }
  });
});
