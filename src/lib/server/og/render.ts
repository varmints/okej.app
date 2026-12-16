import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import type * as ResvgModule from '@resvg/resvg-js';
import type { Font, SatoriNode } from 'satori';
import type Satori from 'satori';
import { ogImageSize } from '#lib/seo';
import { site } from '#lib/site';
import type { OgCard } from './cards';

/** Shared with the catalogue in layout.css. */
export const palette = { blue: '#193be7', white: '#fff' } as const;

// Satori needs static font files, split into the base and extended Latin alphabets.
const fontFiles = [
  ['Archivo', 800, '@fontsource/archivo/files/archivo-latin-800-normal.woff'],
  ['Archivo Ext', 800, '@fontsource/archivo/files/archivo-latin-ext-800-normal.woff'],
  ['Space Grotesk', 500, '@fontsource/space-grotesk/files/space-grotesk-latin-500-normal.woff'],
  [
    'Space Grotesk Ext',
    500,
    '@fontsource/space-grotesk/files/space-grotesk-latin-ext-500-normal.woff',
  ],
] as const;
const displayFont = 'Archivo, Archivo Ext';
const bodyFont = 'Space Grotesk, Space Grotesk Ext';

interface Renderer {
  satori: typeof Satori;
  Resvg: typeof ResvgModule.Resvg;
  fonts: Font[];
}

/**
 * satori and resvg run only while the site is built. Importing them by a name that the bundlers
 * cannot see keeps them out of the server that adapter-node bundles: the server on small.pl runs
 * without node_modules, and resvg is a native module.
 * @param name
 * @returns The module.
 */
const importWhileBuilding = (name: string): Promise<unknown> => import(/* @vite-ignore */ name);
const packages = createRequire(import.meta.url);

let renderer: Promise<Renderer> | undefined;

/** @returns satori, resvg and the fonts, loaded once. */
function loadRenderer(): Promise<Renderer> {
  renderer ??= (async () => {
    const [satori, resvg, fonts] = await Promise.all([
      importWhileBuilding('satori') as Promise<{ default: typeof Satori }>,
      importWhileBuilding('@resvg/resvg-js') as Promise<typeof ResvgModule>,
      Promise.all(
        fontFiles.map(async ([name, weight, file]) => ({
          name,
          weight,
          style: 'normal' as const,
          data: await readFile(packages.resolve(file)),
        }))
      ),
    ]);
    return { satori: satori.default, Resvg: resvg.Resvg, fonts };
  })();
  return renderer;
}

/** An element for satori, in the shape of a React element. */
interface Element {
  type: string;
  key?: string;
  props: Record<string, unknown>;
}

type Child = Element | string | false | undefined;
type Style = Record<string, string | number>;

/**
 * @param type
 * @param props
 * @param children
 * @returns The element; false and undefined children are left out.
 */
function el(type: string, props: Record<string, unknown>, ...children: Child[]): Element {
  return {
    type,
    props: { ...props, children: children.filter(child => child !== false && child !== undefined) },
  };
}

/**
 * @param style
 * @param children
 * @returns A flex box.
 */
function box(style: Style, ...children: Child[]): Element {
  return el('div', { style: { display: 'flex', ...style } }, ...children);
}

/**
 * @param key
 * @param element
 * @returns The element with a key, so that tests can find its box in the layout.
 */
function named(key: string, element: Element): Element {
  return { ...element, key };
}

/** @returns The white o of the wordmark. */
function mark(): Element {
  return named(
    'mark',
    el(
      'svg',
      { width: 64, height: 64, viewBox: '0 0 541 534' },
      el('path', {
        fill: palette.white,
        fillRule: 'evenodd',
        d: 'M0 316C0 129 148 0 325 0C456 0 541 90 541 222C541 403 396 534 215 534C82 534 0 445 0 316ZM204 276C204 215 235 178 280 178C319 178 336 205 336 254C336 316 305 356 260 356C221 356 204 325 204 276Z',
      })
    )
  );
}

/**
 * @param card
 * @returns A cobalt poster with a title, description and project or platform names.
 */
function cardElement(card: OgCard): Element {
  const length = card.title.length;
  const fontSize = length <= 16 ? 106 : length <= 32 ? 82 : length <= 48 ? 68 : 56;
  return named(
    'panel',
    box(
      {
        ...ogImageSize,
        boxSizing: 'border-box',
        flexDirection: 'column',
        padding: '44px 62px',
        backgroundColor: palette.blue,
        color: palette.white,
        fontFamily: bodyFont,
        fontWeight: 500,
        fontSize: 26,
        letterSpacing: '-0.02em',
      },
      box(
        {
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '2px solid white',
          paddingBottom: 24,
        },
        mark(),
        card.kicker
      ),
      named(
        'title',
        el(
          'div',
          {
            style: {
              fontFamily: displayFont,
              fontWeight: 800,
              fontSize,
              lineHeight: 1,
              letterSpacing: '-0.025em',
              marginTop: 36,
              textWrap: 'balance',
            },
          },
          card.title
        )
      ),
      named(
        'text',
        el('div', { style: { fontSize: 30, lineHeight: 1.24, marginTop: 24 } }, card.text)
      ),
      named(
        'footer',
        box(
          {
            marginTop: 'auto',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '2px solid white',
            paddingTop: 20,
          },
          box(
            { fontFamily: displayFont, fontWeight: 800, fontSize: 36, letterSpacing: '-0.04em' },
            site.name
          ),
          card.tags.join(' / ')
        )
      )
    )
  );
}

/**
 * @param card
 * @param onNodeDetected Receives the layout box of every element, for tests.
 * @returns The card as SVG, with its text drawn as paths.
 */
export async function ogCardSvg(
  card: OgCard,
  onNodeDetected?: (node: SatoriNode) => void
): Promise<string> {
  const { satori, fonts } = await loadRenderer();
  return satori(cardElement(card), {
    ...ogImageSize,
    fonts,
    ...(onNodeDetected ? { onNodeDetected } : {}),
  });
}

/**
 * @param card
 * @returns The link preview image of the card, as PNG.
 */
export async function renderOgCard(card: OgCard): Promise<Uint8Array<ArrayBuffer>> {
  const svg = await ogCardSvg(card);
  const { Resvg } = await loadRenderer();
  // The text is already drawn as paths, so resvg needs no fonts of its own.
  const png = new Resvg(svg, { font: { loadSystemFonts: false } }).render().asPng();
  return new Uint8Array(png);
}
