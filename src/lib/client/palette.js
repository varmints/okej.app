// Included in the document head, in a private scope, before the first paint.
const looks = ['kobalt', 'noc', 'solar', 'siarka'];
const key = 'okej.palette';
const placeKey = 'okej.place';
const root = document.documentElement;

/**
 * Solar noon and daylight from the fractional year. As in Kosmische, leave
 * the first hour after sunset and the last hour before sunrise in day mode.
 * @param {Date} now
 * @param {number[] | null | undefined} place
 * @returns {boolean}
 */
function isNight(now, place) {
  if (!place) return now.getHours() >= 20 || now.getHours() < 7;
  const [latitude, longitude] = place;
  const { sin, cos, tan, acos, PI } = Math;
  const rad = PI / 180;
  const day = 86400000;
  const today = Math.floor(now.getTime() / day) * day;
  // The nearest daylight interval can start or end on another UTC date.
  for (const midnight of [today - day, today, today + day]) {
    const year = new Date(midnight).getUTCFullYear();
    const start = Date.UTC(year, 0, 1);
    const f = (2 * PI * (midnight - start)) / (Date.UTC(year + 1, 0, 1) - start);
    const dec =
      0.006918 -
      0.399912 * cos(f) +
      0.070257 * sin(f) -
      0.006758 * cos(2 * f) +
      0.000907 * sin(2 * f) -
      0.002697 * cos(3 * f) +
      0.00148 * sin(3 * f);
    const eq =
      229.18 *
      (0.000075 +
        0.001868 * cos(f) -
        0.032077 * sin(f) -
        0.014615 * cos(2 * f) -
        0.040849 * sin(2 * f));
    const angle =
      cos(90.833 * rad) / (cos(latitude * rad) * cos(dec)) - tan(latitude * rad) * tan(dec);
    if (angle > 1) continue;
    const minutes = (now.getTime() - midnight) / 60000;
    const noon = 720 - 4 * longitude - eq;
    if (Math.abs(minutes - noon) <= 60 + (4 * acos(Math.max(-1, angle))) / rad) return false;
  }
  return true;
}

/**
 * @param {string} placesUrl Public-domain zone.tab positions and aliases from Kosmische. Auto reads
 *   this table once and keeps the position of the current time zone for the next pages.
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars -- called by the inline script in +layout.svelte
function installPalette(placesUrl) {
  let mode = '';
  let timer = 0;
  /** @typedef {Record<string, number[] | null>} Places */
  /** @type {Places} */
  let places = {};
  try {
    places =
      /** @type {Places | null} */ (JSON.parse(localStorage.getItem(placeKey) || '{}')) ?? {};
  } catch {
    // Read the table again if storage is blocked or damaged.
  }

  /** @returns The time zone of the device, which can change during a visit. */
  function zone() {
    try {
      return Intl.DateTimeFormat().resolvedOptions().timeZone;
    } catch {
      return '';
    }
  }

  /** Find the position of the current time zone. Until then Auto uses the local clock. */
  async function locate() {
    const here = zone();
    if (places[here] !== undefined) return;
    try {
      const response = await fetch(placesUrl, { signal: AbortSignal.timeout(2000) });
      if (!response.ok) return;
      const table = await /** @type {Promise<Places>} */ (response.json());
      places = { [here]: table[here] ?? null };
      localStorage.setItem(placeKey, JSON.stringify(places));
    } catch {
      // The local clock still works offline, and this page works without storage.
    }
  }

  /** @returns The palette of the chosen mode, also before it is painted. */
  function current() {
    if (mode !== 'auto') return mode;
    return isNight(new Date(), places[zone()]) ? 'noc' : 'kobalt';
  }

  /** Paint the current palette. In Auto, look at the time again every minute. */
  function apply() {
    clearTimeout(timer);
    if (mode === 'auto') timer = window.setTimeout(apply, 60000);
    root.dataset.mode = mode;
    root.dataset.look = current();
    if (document.body) updateLabels();
  }

  /**
   * Read the latest choice, including after a page cache restore or a change of the time zone.
   * A first visit draws one of the palettes and saves it for the next pages and visits.
   */
  function restore() {
    try {
      const saved = localStorage.getItem(key) || '';
      if (looks.includes(saved) || saved === 'auto') mode = saved;
      else {
        // If storage is cleared during a visit, keep the palette that is on the screen.
        const drawn = mode || looks[Math.floor(Math.random() * looks.length)];
        localStorage.setItem(key, drawn);
        mode = drawn;
      }
    } catch {
      // Without storage a draw would change the palette on every page.
      mode ||= looks[0];
    }
    apply();
    if (mode === 'auto' && places[zone()] === undefined) void locate().then(apply);
  }

  /**
   * Save the choice at once, so that the next click builds on it even before it is painted.
   * @param {string} next
   * @returns {Promise<boolean>} Whether it is still the latest choice once its palette is known.
   */
  async function choose(next) {
    mode = next;
    try {
      localStorage.setItem(key, next);
    } catch {
      // Private browsing can block storage. The current page still works.
    }
    if (next === 'auto') await locate();
    return mode === next;
  }

  restore();
  window.addEventListener('pageshow', restore);
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) restore();
  });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) restore();
  });
  document.addEventListener('DOMContentLoaded', () => {
    updateLabels();
    const dot = document.getElementById('pigment');
    if (dot instanceof HTMLButtonElement) connectDot(dot, { current, choose, apply });
  });
}

/** Keep the browser chrome and the accessible button name in sync. */
function updateLabels() {
  const meta = document.querySelector('meta[name=theme-color]');
  if (meta instanceof HTMLMetaElement)
    meta.content = getComputedStyle(root).getPropertyValue('--band').trim();
  const dot = document.getElementById('pigment');
  if (!dot) return;
  const names = dot.dataset.names?.split('|') ?? looks;
  const name =
    (root.dataset.mode === 'auto' ? 'Auto · ' : '') + names[looks.indexOf(root.dataset.look ?? '')];
  dot.setAttribute('aria-label', name + '. ' + dot.title);
  dot.dataset.label = name;
}

/**
 * @param {HTMLButtonElement} dot
 * @param {{ current: () => string, choose: (mode: string) => Promise<boolean>, apply: () => void }} palette
 */
function connectDot(dot, palette) {
  dot.hidden = false;
  const status = document.getElementById('palette-status');
  let held = false;
  let hold = 0;
  let hide = 0;
  /** @type {ViewTransition | undefined} */
  let latest;

  /** Show the chosen palette and its name. */
  function paint() {
    palette.apply();
    if (!status) return;
    status.textContent = dot.dataset.label ?? '';
    status.classList.add('show');
    clearTimeout(hide);
    hide = window.setTimeout(() => status.classList.remove('show'), 1350);
  }

  /** @param {string} next */
  async function select(next) {
    if (!(await palette.choose(next))) return;
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      paint();
      return;
    }
    const rect = dot.getBoundingClientRect();
    root.style.setProperty('--x', rect.left + rect.width / 2 + 'px');
    root.style.setProperty('--y', rect.top + rect.height / 2 + 'px');
    root.dataset.reveal = '';
    const transition = document.startViewTransition(paint);
    latest = transition;
    // The next click skips this transition, which is not an error, and needs the reveal itself.
    transition.ready.catch(() => {});
    void transition.finished.then(() => {
      if (latest === transition) delete root.dataset.reveal;
    });
  }

  /**
   * While a palette is being revealed, the browser shows pictures of the page and sends clicks on
   * the dot to the root element.
   * @param {MouseEvent} event
   * @returns Whether the pointer or the keyboard is on the dot.
   */
  function onDot(event) {
    if (event.target !== root || !('reveal' in root.dataset)) return event.target === dot;
    const box = dot.getBoundingClientRect();
    return (
      event.clientX >= box.left &&
      event.clientX <= box.right &&
      event.clientY >= box.top &&
      event.clientY <= box.bottom
    );
  }

  /** A scroll or a release outside the dot cancels a pending long press. */
  function cancel() {
    clearTimeout(hold);
    dot.classList.remove('hold');
  }
  document.addEventListener('pointerdown', event => {
    if (!onDot(event) || !event.isPrimary || event.button !== 0) return;
    held = false;
    dot.classList.add('hold');
    hold = window.setTimeout(() => {
      held = true;
      void select('auto');
    }, 620);
  });
  document.addEventListener('pointerup', cancel);
  document.addEventListener('pointercancel', cancel);
  dot.addEventListener('pointerleave', cancel);
  dot.addEventListener('contextmenu', event => event.preventDefault());
  document.addEventListener('click', event => {
    if (!onDot(event)) return;
    cancel();
    if (held && event.detail) return;
    const index = looks.indexOf(palette.current());
    void select(event.shiftKey ? 'auto' : looks[(index + 1) % looks.length]);
  });
}
