import { runInNewContext } from 'node:vm';
import { render } from 'svelte/server';
import { describe, expect, it, vi } from 'vitest';
import { locales } from '#lib/i18n/locales';
import { getNotes, getProjects } from '#lib/server/content';
import NotePage from '../../routes/[lang=locale]/notes/[slug]/+page.svelte';
import ProjectPage from '../../routes/[lang=locale]/projects/[slug]/+page.svelte';
import source from './reader.js?raw';

type Listener = (event: object) => void;
interface HistoryEntry {
  state: unknown;
  path: string;
}

/** Just enough of the elements that the script asks for with instanceof. */
class FakeElement {
  id = '';
  dataset: Record<string, string> = {};
  textContent = '';
  found: Record<string, unknown> = {};
  classList = { add: vi.fn() };
  before = vi.fn();
  focus = vi.fn();
  querySelector = (selector: string) => this.found[selector] ?? null;
  querySelectorAll = (selector: string) => (this.found[selector] as unknown[] | undefined) ?? [];
  closest = (selector: string) => this.found[selector] ?? null;
}
class FakeLink extends FakeElement {
  origin = 'https://okej.app';
  href = '';
}
class FakeInput extends FakeElement {
  checked = false;
}
class FakeTrack extends FakeElement {
  getAttribute = (name: string) => (name === 'data-first' ? this.dataset.first : null);
  dispatchEvent = vi.fn();
}
class FakeDialog extends FakeElement {
  open = false;
  scrollTop = 0;
  closed: Listener = () => undefined;
  showModal() {
    this.open = true;
  }
  close() {
    if (!this.open) return;
    this.open = false;
    this.closed({ target: this });
  }
}

/** One tab: its history outlives a document, as after a reload of the article. */
class Tab {
  entries: HistoryEntry[] = [{ state: null, path: '/pl' }];
  at = 0;
  current() {
    const entry = this.entries[this.at];
    if (!entry) throw new Error('No history entry');
    return entry;
  }
}

/**
 * Load the catalogue with one project in a tab.
 * @param tab
 * @param fetch
 * @returns The fake page and the actions of its reader.
 */
function openCatalogue(tab: Tab, fetch: (url: string, options: object) => Promise<object>) {
  const listeners: Record<string, Listener[]> = {};
  const fire = (type: string, event: object = {}) => {
    for (const listener of listeners[type] ?? []) listener(event);
  };
  const addEventListener = (type: string, listener: Listener) => {
    (listeners[type] ??= []).push(listener);
  };
  const go = (step: number) => {
    tab.at += step;
    fire('popstate');
  };

  const status = new FakeElement();
  status.dataset = { loading: 'Wczytywanie…', loaded: 'Wczytano.', error: 'Błąd' };
  const link = Object.assign(new FakeLink(), { href: '/pl/projekty/kosmische' });
  link.dataset.preview = 'project-kosmische';
  link.found['a[data-preview]'] = link;
  const dialog = Object.assign(new FakeDialog(), { id: 'project-kosmische' });
  dialog.closed = event => fire('close', event);
  dialog.found = {
    '[role="status"]': status,
    'a.more': link,
    '.title': { textContent: 'Kosmische' },
  };
  const index = new FakeInput();
  const track = new FakeTrack();

  const document = {
    title: 'okej.app',
    addEventListener,
    getElementById: (id: string) => ({ [dialog.id]: dialog, index })[id] ?? null,
    querySelectorAll: () => [dialog],
    querySelector: (selector: string) =>
      ({ '.projects': track, '#index:checked': index.checked ? index : null })[selector] ?? null,
  };
  const window = { scrollY: 0, addEventListener, setTimeout, scrollTo: vi.fn() };
  runInNewContext(source, {
    document,
    window,
    fetch,
    clearTimeout,
    AbortSignal,
    Event,
    requestAnimationFrame: (callback: () => void) => callback(),
    location: { origin: 'https://okej.app' },
    history: {
      get state() {
        return tab.current().state;
      },
      replaceState: (state: unknown, _: string, path = tab.current().path) =>
        (tab.entries[tab.at] = { state, path }),
      pushState(state: unknown, _: string, path: string) {
        tab.entries.splice(++tab.at, Infinity, { state, path });
      },
      back: () => go(-1),
    },
    DOMParser: class {
      parseFromString = (title: string) => ({ title, querySelector: () => new FakeElement() });
    },
    Element: FakeElement,
    HTMLElement: FakeElement,
    HTMLAnchorElement: FakeLink,
    HTMLDialogElement: FakeDialog,
    HTMLInputElement: FakeInput,
    HTMLLinkElement: class {},
  });
  fire('pageshow', { persisted: false });
  const mouse = { button: 0, pointerType: 'mouse', target: link, preventDefault: vi.fn() };
  return {
    document,
    window,
    dialog,
    status,
    index,
    track,
    go,
    fire,
    press: () => fire('pointerdown', mouse),
    click: () => fire('click', mouse),
  };
}

const answer = () => Promise.resolve({ ok: true, text: () => Promise.resolve('Cała strona') });

describe('previews of the catalogue', () => {
  it('follow the history and load their text once', async () => {
    const tab = new Tab();
    const fetch = vi.fn(answer);
    const page = openCatalogue(tab, fetch);

    page.press();
    page.click();
    expect(tab.current().path).toBe('/pl/projekty/kosmische');
    expect(page.document.title).toBe('Kosmische');
    expect(page.status.textContent).toBe('Wczytywanie…');
    await vi.waitFor(() => {
      expect(page.document.title).toBe('Cała strona');
    });
    expect(page.status.before).toHaveBeenCalledOnce();
    expect(page.status.textContent).toBe('Wczytano.');

    page.go(-1);
    expect([page.dialog.open, page.document.title]).toEqual([false, 'okej.app']);
    page.go(1);
    expect([page.dialog.open, page.document.title]).toEqual([true, 'Cała strona']);
    page.dialog.close();
    expect(tab.current().path).toBe('/pl');
    expect(fetch).toHaveBeenCalledOnce();
  });

  it('try again after a request without an answer', async () => {
    const fetch = vi.fn(answer);
    fetch.mockRejectedValueOnce(new DOMException('No answer', 'TimeoutError'));
    const page = openCatalogue(new Tab(), fetch);

    page.click();
    expect(fetch).toHaveBeenCalledExactlyOnceWith(
      '/pl/projekty/kosmische',
      expect.objectContaining({ signal: expect.any(AbortSignal) as AbortSignal })
    );
    await vi.waitFor(() => {
      expect(page.status.textContent).toBe('Błąd');
    });
    page.dialog.close();
    page.click();
    await vi.waitFor(() => {
      expect(page.status.textContent).toBe('Wczytano.');
    });
  });

  it('leave the catalogue in its place, also when Back has to load it anew', async () => {
    const tab = new Tab();
    const page = openCatalogue(tab, answer);
    page.window.scrollY = 300;
    page.click();
    page.go(-1);
    expect(page.window.scrollTo).not.toHaveBeenCalled();

    page.index.checked = true;
    page.window.scrollY = 700;
    page.fire('scroll');
    await vi.waitFor(() => {
      expect(tab.current().state).toEqual({ catalogue: { y: 700, index: true } });
    });

    page.go(1);
    // The article was reloaded here, so the catalogue has no document any more.
    tab.at = 0;
    const anew = openCatalogue(tab, answer);
    expect(anew.window.scrollTo).toHaveBeenCalledExactlyOnceWith({ top: 700, behavior: 'instant' });
    expect(anew.index.checked).toBe(true);
  });

  it('restore the first cover, even when the preview opened on a different project', () => {
    const tab = new Tab();
    const page = openCatalogue(tab, answer);
    page.track.dataset.first = 'endlessly';
    page.click();
    expect(tab.current().path).toBe('/pl/projekty/kosmische');
    tab.at = 0;
    const anew = openCatalogue(tab, answer);
    expect(anew.track.dataset.first).toBe('endlessly');
    expect(anew.track.dispatchEvent).toHaveBeenCalledWith(
      expect.objectContaining({ type: 'restore' })
    );
  });
});

describe('full pages', () => {
  it('have one text for the preview to take', () => {
    for (const locale of locales) {
      const data = { locale, crumbs: [], notes: [] };
      const pages = [
        ...getProjects(locale).map(project =>
          render(ProjectPage, { props: { data: { ...data, project } } as never })
        ),
        ...getNotes(locale).map(note =>
          render(NotePage, { props: { data: { ...data, note } } as never })
        ),
      ];
      expect(pages.length).toBeGreaterThan(0);
      for (const { body } of pages) expect(body.match(/class="prose"/g)).toHaveLength(1);
    }
  });
});
