import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import type * as ResvgModule from '@resvg/resvg-js';
import type { Font, SatoriNode } from 'satori';
import type Satori from 'satori';
import type { Knob } from '#lib/content/types';
import { ogImageSize } from '#lib/seo';
import { site } from '#lib/site';
import type { OgCard, OgTag } from './cards';

/** Colors of the Rack design; each one is the token of the same name in src/routes/layout.css. */
export const palette = {
  cabinet: '#111113',
  rail: '#8e8e88',
  screw: '#3a3a3e',
  jack: '#b4b4ae',
  knob: '#2c2c30',
  fg: '#f2f2ee',
  accent: '#f76b15',
  panel: '#e4e4df',
  'panel-screw': '#a3a39d',
  'panel-fg': '#141416',
  'panel-muted': '#4a4a4f',
  'panel-body': '#2a2a2e',
} as const;

/*
 * The fonts of the site. Fontsource splits each font by script: the latin-ext files have the Polish
 * letters. Satori looks for a letter in the families the style lists, in order, so each part is a
 * family of its own. Satori reads no variable fonts, so the text is the static Fraunces.
 */
const fontFiles = [
  ['Fraunces', 400, '@fontsource/fraunces/files/fraunces-latin-400-normal.woff'],
  ['Fraunces Ext', 400, '@fontsource/fraunces/files/fraunces-latin-ext-400-normal.woff'],
  [
    'Barlow Condensed',
    600,
    '@fontsource/barlow-condensed/files/barlow-condensed-latin-600-normal.woff',
  ],
  [
    'Barlow Condensed Ext',
    600,
    '@fontsource/barlow-condensed/files/barlow-condensed-latin-ext-600-normal.woff',
  ],
  [
    'Barlow Condensed',
    700,
    '@fontsource/barlow-condensed/files/barlow-condensed-latin-700-normal.woff',
  ],
  [
    'Barlow Condensed Ext',
    700,
    '@fontsource/barlow-condensed/files/barlow-condensed-latin-ext-700-normal.woff',
  ],
  ['DM Mono', 400, '@fontsource/dm-mono/files/dm-mono-latin-400-normal.woff'],
  ['DM Mono Ext', 400, '@fontsource/dm-mono/files/dm-mono-latin-ext-400-normal.woff'],
] as const;
const bodyFont = 'Fraunces, Fraunces Ext';
const displayFont = 'Barlow Condensed, Barlow Condensed Ext';
const monoFont = 'DM Mono, DM Mono Ext';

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
 * @param size
 * @param color
 * @param style
 * @returns A round dot: a screw, an LED or the LED of a tag.
 */
function dot(size: number, color: string, style: Style = {}): Element {
  return box({ width: size, height: size, borderRadius: size, backgroundColor: color, ...style });
}

/**
 * @param key
 * @param element
 * @returns The element with a key, so that tests can find its box in the layout.
 */
function named(key: string, element: Element): Element {
  return { ...element, key };
}

/**
 * @param fontSize
 * @param fontWeight
 * @param letterSpacing
 * @returns Condensed capitals, as the caps utility of the site sets them.
 */
function caps(fontSize: number, fontWeight: number, letterSpacing: string): Style {
  return {
    fontFamily: displayFont,
    fontSize,
    fontWeight,
    letterSpacing,
    textTransform: 'uppercase',
  };
}

/**
 * @param size
 * @param slot Angle of the slot, in degrees.
 * @param dark A rail screw rather than a panel screw.
 * @returns A domed screw head with its slot, like the .screw class of the site.
 */
function screw(size: number, slot: number, dark = false): Element {
  const [light, shade] = dark ? ['#5c5c61', '#26262a'] : ['#d4d4ce', '#8d8d87'];
  return box(
    {
      width: size,
      height: size,
      flexShrink: 0,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: size,
      backgroundImage: `radial-gradient(circle at 35% 30%, ${light}, ${shade} 75%)`,
    },
    box({
      width: size - 3,
      height: Math.max(1.5, size / 6),
      borderRadius: 1,
      backgroundColor: dark ? 'rgba(0, 0, 0, 0.65)' : 'rgba(0, 0, 0, 0.42)',
      transform: `rotate(${slot}deg)`,
    })
  );
}

/** @returns A rack rail with ten screws, as the site's racks have. */
function rail(): Element {
  return box(
    {
      height: 26,
      padding: '0 26px',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: palette.rail,
      backgroundImage:
        'linear-gradient(180deg, rgba(255, 255, 255, 0.3), rgba(255, 255, 255, 0) 45%, rgba(0, 0, 0, 0.2))',
    },
    ...Array.from({ length: 10 }, (_, index) => screw(10, (index * 53) % 180, true))
  );
}

/**
 * @param edge
 * @param code Printed between the screws.
 * @returns The two screws along one edge of the panel.
 */
function panelScrews(edge: 'top' | 'bottom', code?: string): Element {
  return box(
    {
      position: 'absolute',
      left: 16,
      right: 16,
      [edge]: 14,
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    screw(13, edge === 'top' ? 35 : 110),
    code &&
      box(
        {
          fontFamily: monoFont,
          fontSize: 17,
          letterSpacing: '0.06em',
          color: palette['panel-muted'],
        },
        code
      ),
    screw(13, edge === 'top' ? -20 : 70)
  );
}

/**
 * @param size
 * @returns A jack, as Jack.svelte draws it.
 */
function jack(size: number): Element {
  return el(
    'svg',
    { width: size, height: size, viewBox: '0 0 26 26' },
    el('circle', { cx: 13, cy: 13, r: 12, fill: palette.jack }),
    el('circle', { cx: 13, cy: 13, r: 8, fill: palette.rail }),
    el('circle', { cx: 13, cy: 13, r: 5, fill: palette['panel-fg'] })
  );
}

/**
 * @param size
 * @param style Where its middle is, across.
 * @returns A plug in a jack of the logo, centered on the logo's middle line.
 */
function plug(size: number, style: Style): Element {
  return el(
    'svg',
    {
      width: size,
      height: size,
      viewBox: '0 0 16 16',
      style: { position: 'absolute', top: '50%', marginTop: -size / 2, ...style },
    },
    el('circle', { cx: 8, cy: 8, r: 7.6, fill: palette.knob }),
    el('circle', { cx: 8, cy: 8, r: 3.4, fill: palette.accent })
  );
}

/**
 * The logo, as Logo.svelte draws it: a patch cable runs from the jack, under the name, into a
 * second jack. Its sizes are in em of the name, which is 3.97em wide. satori gives an svg no
 * width of its own, so the cable has a fixed one, and a test checks that it ends in the second
 * jack.
 * @param size Font size of the name.
 * @returns The logo.
 */
function logo(size: number): Element {
  const em = (value: number): number => value * size;
  return box(
    { position: 'relative', alignItems: 'center', gap: em(0.385) },
    jack(em(1)),
    box({ ...caps(size, 700, '0.06em'), color: palette['panel-fg'] }, site.name),
    named('logo-jack-end', jack(em(0.78))),
    named(
      'logo-cable',
      el(
        'svg',
        {
          width: em(5.63),
          height: em(0.8),
          viewBox: '0 0 563 80',
          preserveAspectRatio: 'none',
          style: { position: 'absolute', left: em(0.5), top: '50%' },
        },
        el('path', {
          d: 'M0 0C0 107 563 107 563 0',
          fill: 'none',
          stroke: palette.accent,
          strokeWidth: 12,
          strokeLinecap: 'round',
        })
      )
    ),
    plug(em(0.6), { left: em(0.5 - 0.3) }),
    plug(em(0.47), { right: em(0.39 - 0.235) })
  );
}

/** Eleven scale marks over a knob's travel, from -135° to 135°, as Knob.svelte draws them. */
const knobMarks = Array.from({ length: 11 }, (_, index) => -135 + index * 27);

/**
 * @param item
 * @param color The module's color, for the pointer of the accent knob.
 * @returns A knob with its scale and label, drawn like Knob.svelte.
 */
function knob(item: Knob, color: string): Element {
  return box(
    { flexDirection: 'column', alignItems: 'center', gap: 6 },
    el(
      'svg',
      { width: 78, height: 78, viewBox: '0 0 52 52' },
      ...knobMarks.map((mark, index) =>
        el('path', {
          d: 'M26 2.5V5.5',
          stroke: palette['panel-muted'],
          strokeWidth: 1.2,
          strokeLinecap: 'round',
          opacity: index === 0 || index === knobMarks.length - 1 ? 1 : 0.5,
          transform: `rotate(${mark} 26 26)`,
        })
      ),
      el('circle', { cx: 26, cy: 26, r: 19, fill: palette['panel-fg'] }),
      el('circle', {
        cx: 26,
        cy: 26,
        r: 17.25,
        fill: 'none',
        stroke: palette.knob,
        strokeWidth: 1.5,
        strokeDasharray: '1.2 1.5',
      }),
      el('circle', { cx: 26, cy: 26, r: 13.5, fill: palette.knob }),
      el('path', {
        d: 'M26 26V12',
        stroke: item.accent ? color : palette.fg,
        strokeWidth: 3,
        strokeLinecap: 'round',
        transform: `rotate(${item.angle} 26 26)`,
      })
    ),
    box({ ...caps(17, 600, '0.1em'), color: palette['panel-muted'] }, item.label)
  );
}

/**
 * @param item
 * @returns A label of the bottom right corner.
 */
function tag(item: OgTag): Element {
  return box({ alignItems: 'center', gap: 9 }, item.color && dot(12, item.color), item.label);
}

/**
 * @param title
 * @returns Font size of the title: a project's name fills one line, a long note title takes three.
 */
function titleSize(title: string): number {
  if (title.length <= 16) return 128;
  if (title.length <= 30) return 100;
  if (title.length <= 44) return 84;
  return 70;
}

/**
 * @param card
 * @param color
 * @returns The kicker with the module's LED on the right.
 */
function header(card: OgCard, color: string): Element {
  return box(
    { alignItems: 'center', justifyContent: 'space-between', gap: 32 },
    box({ ...caps(26, 600, '0.16em'), color: palette['panel-muted'] }, card.kicker),
    dot(22, color, { flexShrink: 0, boxShadow: `0 0 0 6px ${color}40` })
  );
}

/**
 * @param card
 * @returns The title, at most three lines.
 */
function title(card: OgCard): Element {
  return named(
    'title',
    el(
      'div',
      {
        style: {
          ...caps(titleSize(card.title), 700, '0.01em'),
          marginTop: 14,
          lineHeight: 1,
          textWrap: 'balance',
          lineClamp: 3,
          color: palette['panel-fg'],
        },
      },
      card.title
    )
  );
}

/**
 * @param card
 * @param color
 * @returns The stripe, then the text with the module's knobs beside it.
 */
function body(card: OgCard, color: string): Element[] {
  return [
    box(
      { marginTop: 26, height: 8 },
      ...(card.stripe ?? [color]).map(segment => box({ flexGrow: 1, backgroundColor: segment }))
    ),
    box(
      { marginTop: 24, alignItems: 'flex-start', justifyContent: 'space-between', gap: 40 },
      named(
        'text',
        el(
          'div',
          {
            style: {
              flexShrink: 1,
              fontFamily: bodyFont,
              fontSize: 29,
              lineHeight: 1.38,
              lineClamp: 2,
              color: palette['panel-body'],
            },
          },
          card.text
        )
      ),
      card.knobs && box({ flexShrink: 0, gap: 26 }, ...card.knobs.map(item => knob(item, color)))
    ),
  ];
}

/**
 * @param card
 * @returns The logo, with the card's tags on the right.
 */
function footer(card: OgCard): Element {
  return named(
    'footer',
    box(
      { marginTop: 'auto', alignItems: 'center', justifyContent: 'space-between', gap: 32 },
      logo(32),
      box(
        {
          ...caps(21, 600, '0.12em'),
          alignItems: 'center',
          gap: 22,
          color: palette['panel-muted'],
        },
        ...card.tags.map(tag)
      )
    )
  );
}

/**
 * @param card
 * @returns The card as a module panel between two rack rails.
 */
function cardElement(card: OgCard): Element {
  const color = card.color ?? palette.accent;
  return box(
    { width: '100%', height: '100%', flexDirection: 'column', backgroundColor: palette.cabinet },
    rail(),
    box(
      { flexGrow: 1, padding: 22 },
      named(
        'panel',
        box(
          {
            position: 'relative',
            flexGrow: 1,
            flexDirection: 'column',
            padding: '40px 58px 38px',
            borderRadius: 6,
            backgroundColor: palette.panel,
            backgroundImage:
              'linear-gradient(180deg, rgba(255, 255, 255, 0.45), rgba(255, 255, 255, 0) 160px)',
          },
          panelScrews('top', card.code),
          panelScrews('bottom'),
          header(card, color),
          title(card),
          ...body(card, color),
          footer(card)
        )
      )
    ),
    rail()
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
