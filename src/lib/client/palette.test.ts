import { runInNewContext } from 'node:vm';
import { afterEach, describe, expect, it, vi } from 'vitest';
import source from './palette.js?raw';
import places from './places.json';

const placesUrl = '/places.json';
const looks = ['kobalt', 'noc', 'solar', 'siarka'];

afterEach(() => {
  vi.restoreAllMocks();
});

/**
 * Run the head script before there is a body or any interactive control.
 * @param saved
 * @param zone
 * @param instant
 * @param located Whether Auto has already saved the position of the time zone.
 * @param blocked Whether the browser refuses to save anything.
 * @returns The attributes that select the initial palette, the saved values and the table requests.
 */
function run(
  saved: string | null,
  zone = 'Europe/Warsaw',
  instant = '2026-12-16T12:00Z',
  located = true,
  blocked = false
) {
  const dataset: Record<string, string> = {};
  const table: Record<string, number[] | undefined> = places;
  const storage = new Map<string, string>();
  if (saved !== null) storage.set('okej.palette', saved);
  if (located) storage.set('okej.place', JSON.stringify({ [zone]: table[zone] ?? null }));
  const fetch = vi.fn(() => Promise.resolve({ ok: true, json: () => Promise.resolve(places) }));
  const listeners: Record<string, (event?: object) => void> = {};
  runInNewContext(source + `\ninstallPalette('${placesUrl}')`, {
    Math,
    document: { documentElement: { dataset }, addEventListener: vi.fn() },
    window: {
      addEventListener: (type: string, listener: () => void) => (listeners[type] = listener),
      setTimeout: vi.fn(),
    },
    clearTimeout: vi.fn(),
    fetch,
    AbortSignal,
    localStorage: {
      getItem: (key: string) => storage.get(key) ?? null,
      setItem(key: string, value: string) {
        if (blocked) throw new Error('QuotaExceededError');
        storage.set(key, value);
      },
    },
    Intl: { DateTimeFormat: () => ({ resolvedOptions: () => ({ timeZone: zone }) }) },
    Date: class extends Date {
      constructor(time = Date.parse(instant)) {
        super(time);
      }
    },
  });
  return { dataset, storage, fetch, listeners };
}

const initial = (...options: Parameters<typeof run>) => run(...options).dataset;

describe('initial palette', () => {
  it('draws one of the palettes on the first visit and saves it', () => {
    const random = vi.spyOn(Math, 'random');
    for (const saved of [null, 'unknown']) {
      for (const [index, look] of looks.entries()) {
        for (const value of [index / 4, index / 4 + 0.2499]) {
          random.mockReturnValue(value);
          const { dataset, storage } = run(saved);
          expect(dataset).toEqual({ mode: look, look });
          expect(storage.get('okej.palette')).toBe(look);
        }
      }
    }
  });

  it('restores the saved palette without a draw, regardless of daylight', () => {
    const random = vi.spyOn(Math, 'random');
    for (const look of looks) expect(initial(look)).toEqual({ mode: look, look });
    expect(random).not.toHaveBeenCalled();
  });

  it('keeps the palette on the screen when storage is cleared during a visit', () => {
    const random = vi.spyOn(Math, 'random').mockReturnValue(0.6);
    const { dataset, storage, listeners } = run(null);
    storage.clear();
    random.mockReturnValue(0);
    listeners.storage?.({ key: null });
    expect(dataset.look).toBe('solar');
    expect(storage.get('okej.palette')).toBe('solar');
  });

  it('stays cobalt on every page when nothing can be saved', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.6);
    expect(initial(null, undefined, undefined, true, true).look).toBe('kobalt');
  });

  it('allows an hour after sunset and before sunrise in Warsaw', () => {
    const warsaw = (time: string) => initial('auto', 'Europe/Warsaw', '2026-12-16T' + time + 'Z');
    expect(warsaw('14:50').look).toBe('kobalt');
    expect(warsaw('15:50')).toEqual({ mode: 'auto', look: 'noc' });
    expect(warsaw('05:00').look).toBe('noc');
    expect(warsaw('06:00').look).toBe('kobalt');
  });

  it('handles the date line and polar seasons', () => {
    expect(initial('auto', 'Pacific/Auckland', '2026-12-16T21:00Z').look).toBe('kobalt');
    expect(initial('auto', 'Pacific/Auckland', '2026-12-16T12:00Z').look).toBe('noc');
    expect(initial('auto', 'Arctic/Longyearbyen').look).toBe('noc');
    expect(initial('auto', 'Arctic/Longyearbyen', '2026-06-16T00:00Z').look).toBe('kobalt');
  });

  it('uses local hours in a zone without coordinates', () => {
    for (const hour of [6, 7, 19, 20]) {
      const time = new Date(2026, 0, 1, hour).toISOString();
      expect(initial('auto', 'UTC', time).look).toBe(hour < 7 || hour >= 20 ? 'noc' : 'kobalt');
    }
  });

  it('reads the table of time zones only for Auto, once', async () => {
    expect(run('solar', undefined, undefined, false).fetch).not.toHaveBeenCalled();
    expect(run('auto').fetch).not.toHaveBeenCalled();

    // The clock says day until the table says that the sun does not rise there in December.
    const instant = new Date(2026, 11, 16, 12).toISOString();
    const { dataset, storage, fetch } = run('auto', 'Arctic/Longyearbyen', instant, false);
    expect(dataset.look).toBe('kobalt');
    expect(fetch).toHaveBeenCalledExactlyOnceWith(placesUrl, expect.anything());
    await vi.waitFor(() => {
      expect(dataset).toEqual({ mode: 'auto', look: 'noc' });
    });
    expect(storage.get('okej.place')).toBe(
      JSON.stringify({ 'Arctic/Longyearbyen': places['Arctic/Longyearbyen'] })
    );
  });
});

describe('palette dot', () => {
  it('moves on with every click, also while the previous palette is still being painted', async () => {
    const dataset: Record<string, string> = {};
    const listeners: Record<string, (event?: object) => void> = {};
    class Button {
      dataset = { names: 'Kobalt|Noc|Solar|Siarka' };
      classList = { add: vi.fn(), remove: vi.fn() };
      setAttribute = vi.fn();
      getBoundingClientRect = () => ({
        left: 0,
        top: 0,
        right: 44,
        bottom: 44,
        width: 44,
        height: 44,
      });
      addEventListener(type: string, listener: () => void) {
        listeners[type] = listener;
      }
    }
    const dot = new Button();
    const root = { dataset, style: { setProperty: vi.fn() } };
    const transitions: { paint: () => void; finish: () => void }[] = [];
    runInNewContext(source + `\ninstallPalette('${placesUrl}')`, {
      document: {
        documentElement: root,
        querySelector: () => null,
        getElementById: (id: string) => (id === 'pigment' ? dot : null),
        addEventListener: (type: string, listener: () => void) => (listeners[type] = listener),
        startViewTransition(paint: () => void) {
          const { promise, resolve } = Promise.withResolvers<undefined>();
          transitions.push({ paint, finish: () => resolve(undefined) });
          // Each transition is skipped by the next one.
          return { ready: Promise.reject(new Error('AbortError')), finished: promise };
        },
      },
      window: { addEventListener: vi.fn(), setTimeout: vi.fn() },
      clearTimeout: vi.fn(),
      matchMedia: () => ({ matches: false }),
      localStorage: { getItem: () => 'kobalt', setItem: vi.fn() },
      HTMLButtonElement: Button,
      HTMLMetaElement: class {},
    });
    listeners.DOMContentLoaded?.();
    expect(dataset.look).toBe('kobalt');

    listeners.click?.({ detail: 1, target: dot });
    await vi.waitFor(() => {
      expect(transitions).toHaveLength(1);
    });
    // Until a transition ends, the browser sends the clicks on the dot to the root element.
    listeners.click?.({ detail: 1, target: root, clientX: 500, clientY: 20 });
    listeners.click?.({ detail: 1, target: root, clientX: 20, clientY: 20 });
    await vi.waitFor(() => {
      expect(transitions).toHaveLength(2);
    });
    const [first, second] = transitions;
    first?.paint();
    second?.paint();
    expect(dataset.look).toBe('solar');

    first?.finish();
    await Promise.resolve();
    expect(dataset.reveal).toBe('');
    second?.finish();
    await vi.waitFor(() => {
      expect(dataset.reveal).toBeUndefined();
    });
  });
});
