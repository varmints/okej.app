import { describe, expect, it } from 'vitest';
import { gatewayScript } from './gateway';

interface Visitor {
  cookie?: string;
  /** The browser's time zone; null when Intl is unavailable. */
  timeZone?: string | null;
  search?: string;
  hash?: string;
}

/**
 * Runs the inline script of okej.app/ in a fake browser.
 * @param visitor
 * @returns The address the script opened.
 */
function openGateway(visitor: Visitor): string {
  const { cookie = '', timeZone, search = '', hash = '' } = visitor;
  let opened = '';
  const location = {
    search,
    hash,
    replace: (url: string) => {
      opened = url;
    },
  };
  const intl = {
    DateTimeFormat: () => {
      if (timeZone === null) throw new Error('Intl is unavailable');
      return { resolvedOptions: () => ({ timeZone }) };
    },
  };
  // eslint-disable-next-line @typescript-eslint/no-implied-eval -- runs the inline script under test
  const run = new Function('document', 'location', 'Intl', gatewayScript) as (
    document: { cookie: string },
    location: unknown,
    intl: unknown
  ) => void;
  run({ cookie }, location, intl);
  return opened;
}

describe('gatewayScript', () => {
  it('opens Polish for the Polish time zone', () => {
    expect(openGateway({ timeZone: 'Europe/Warsaw' })).toBe('/pl');
  });

  it('opens English everywhere else', () => {
    expect(openGateway({ timeZone: 'Europe/Berlin' })).toBe('/en');
    expect(openGateway({ timeZone: 'America/New_York' })).toBe('/en');
    expect(openGateway({})).toBe('/en');
    expect(openGateway({ timeZone: null })).toBe('/en');
    expect(openGateway({ timeZone: 'toString' })).toBe('/en');
  });

  it('prefers the language the visitor chose', () => {
    expect(openGateway({ cookie: 'lang=pl', timeZone: 'America/New_York' })).toBe('/pl');
    expect(openGateway({ cookie: 'theme=dark; lang=en', timeZone: 'Europe/Warsaw' })).toBe('/en');
  });

  it('ignores other cookies and unknown languages', () => {
    expect(openGateway({ cookie: 'lang=de', timeZone: 'Europe/Warsaw' })).toBe('/pl');
    expect(openGateway({ cookie: 'xlang=pl', timeZone: 'Asia/Tokyo' })).toBe('/en');
    expect(openGateway({ cookie: 'lang=/evil.example', timeZone: 'Asia/Tokyo' })).toBe('/en');
  });

  it('keeps the query and the hash', () => {
    expect(openGateway({ timeZone: 'Europe/Warsaw', search: '?ref=card', hash: '#kontakt' })).toBe(
      '/pl?ref=card#kontakt'
    );
  });
});
