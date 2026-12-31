// Keep normal links for opening a new tab, copying an address and browsers without dialogs.
/**
 * @param {MouseEvent} event
 * @returns Whether to leave the link to the browser.
 */
function useBrowser(event) {
  return (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.ctrlKey ||
    event.metaKey ||
    event.altKey ||
    event.shiftKey
  );
}

/**
 * @param {MouseEvent} event
 * @returns Whether the pointer is beside the dialog, on its backdrop.
 */
function onBackdrop(event) {
  if (!(event.target instanceof HTMLDialogElement)) return false;
  const box = event.target.getBoundingClientRect();
  return (
    event.clientX < box.left ||
    event.clientX > box.right ||
    event.clientY < box.top ||
    event.clientY > box.bottom
  );
}

/** @typedef {{preview?: string, catalogue?: {y: number, index: boolean, first?: string}}} ReaderEntry */

/** @returns {ReaderEntry} */
function entry() {
  return /** @type {ReaderEntry | null} */ (history.state) ?? {};
}

const homeTitle = document.title;
const canonical = document.querySelector('link[rel="canonical"]');
const homeUrl = canonical instanceof HTMLLinkElement ? canonical.href : '';

/** Dialogs with a request on its way. */
const loading = new WeakSet();

/**
 * Use the same static HTML as a direct visit. Each dialog keeps its own result, so a slow request
 * cannot replace a different preview. A failed request leaves the full-page links and allows retry.
 * @param {HTMLDialogElement} dialog
 */
async function loadPreview(dialog) {
  const status = dialog.querySelector('[role="status"]');
  const link = dialog.querySelector('a.more');
  if (!(status instanceof HTMLElement) || !(link instanceof HTMLAnchorElement)) return;
  if (dialog.dataset.title || loading.has(dialog)) return;
  loading.add(dialog);
  status.textContent = status.dataset.loading ?? '';
  try {
    const response = await fetch(link.href, {
      mode: 'same-origin',
      redirect: 'error',
      // Without an answer the next opening could not try again. Safari 15 has no such signal.
      signal: 'timeout' in AbortSignal ? AbortSignal.timeout(10000) : null,
    });
    if (!response.ok) throw new Error('Preview unavailable');
    const page = new DOMParser().parseFromString(await response.text(), 'text/html');
    const prose = page.querySelector('main .prose');
    if (!prose) throw new Error('No article body');
    // The preview's title is an h2, so the headings of the article sit one level below it.
    for (const heading of prose.querySelectorAll('h2, h3, h4, h5')) {
      heading.setAttribute('aria-level', String(Number(heading.tagName[1]) + 1));
    }
    status.before(prose);
    // From now on only screen readers get the status.
    status.classList.add('quiet');
    status.textContent = status.dataset.loaded ?? '';
    dialog.dataset.title = page.title;
    if (dialog.open) document.title = page.title;
  } catch {
    status.textContent = status.dataset.error ?? '';
  }
  loading.delete(dialog);
}

/**
 * @param {MouseEvent} event
 * @returns {[HTMLAnchorElement, HTMLDialogElement] | undefined} The pressed link and its preview.
 */
function previewLink(event) {
  if (useBrowser(event) || !(event.target instanceof Element)) return;
  const link = event.target.closest('a[data-preview]');
  if (!(link instanceof HTMLAnchorElement) || link.origin !== location.origin) return;
  const dialog = document.getElementById(link.dataset.preview ?? '');
  if (dialog instanceof HTMLDialogElement) return [link, dialog];
}

/** Keep the place in the catalogue in its history entry: Back can have to load the page anew. */
function rememberPlace() {
  const index = Boolean(document.querySelector('#index:checked'));
  const first = document.querySelector('.projects')?.getAttribute('data-first') ?? undefined;
  history.replaceState({ catalogue: { y: window.scrollY, index, first } }, '');
}

let moved = 0;
/** After the first preview the entry has a place. Keep it up to date, as Forward leaves no time. */
function followPlace() {
  clearTimeout(moved);
  moved = window.setTimeout(() => {
    if (entry().catalogue) rememberPlace();
  }, 150);
}

/** Show a newly loaded catalogue as it was left, also after a reload of the article. */
function restorePlace() {
  const { catalogue } = entry();
  if (catalogue) {
    const index = document.getElementById('index');
    if (index instanceof HTMLInputElement && catalogue.index) index.checked = true;
    const track = document.querySelector('.projects');
    if (track instanceof HTMLElement && catalogue.first) {
      track.dataset.first = catalogue.first;
      track.dispatchEvent(new Event('restore'));
    }
    window.scrollTo({ top: catalogue.y, behavior: 'instant' });
  }
  window.addEventListener('scroll', followPlace, { passive: true });
  document.addEventListener('change', followPlace);
}

/** An open preview has its own history entry, so that Back closes it instead of leaving the page. */
function followHistory() {
  const { preview: id } = entry();
  document.title = homeTitle;
  if (canonical instanceof HTMLLinkElement) {
    canonical.href = id ? new URL(location.pathname, homeUrl).href : homeUrl;
  }
  for (const dialog of document.querySelectorAll('dialog')) {
    if (dialog.id !== id) dialog.close();
    else {
      document.title =
        dialog.dataset.title || dialog.querySelector('.title')?.textContent || homeTitle;
      if (!dialog.open) {
        dialog.showModal();
        dialog.scrollTop = 0;
        void loadPreview(dialog);
      }
    }
  }
}

if (typeof HTMLDialogElement !== 'undefined' && typeof fetch === 'function') {
  // A click ends on the backdrop also when a text selection begins in the dialog and leaves it.
  let pressed = false;
  document.addEventListener('pointerdown', event => {
    pressed = onBackdrop(event);
    // A mouse button is down for a moment before the click. A touch can be the start of a scroll.
    const preview = event.pointerType === 'mouse' && previewLink(event);
    if (preview) void loadPreview(preview[1]);
  });
  document.addEventListener('click', event => {
    const preview = previewLink(event);
    if (preview) {
      const [link, { id }] = preview;
      // A preview closed a moment ago can still hold its entry, as "close" comes with the next frame.
      if (entry().preview) history.replaceState({ preview: id }, '', link.href);
      else {
        rememberPlace();
        history.pushState({ preview: id }, '', link.href);
      }
      // Reload the standalone article at its start, not at the catalogue's scroll offset.
      history.scrollRestoration = 'manual';
      event.preventDefault();
      followHistory();
    } else if (pressed && event.target instanceof HTMLDialogElement && onBackdrop(event)) {
      event.target.close();
    }
  });
  // This event does not bubble.
  document.addEventListener(
    'close',
    event => {
      const dialog = event.target;
      if (!(dialog instanceof HTMLDialogElement) || dialog.open) return;
      const link = document.querySelector('a[data-preview="' + dialog.id + '"]');
      if (link instanceof HTMLAnchorElement) link.focus({ preventScroll: true });
      if (entry().preview === dialog.id) history.back();
    },
    true
  );
  window.addEventListener('popstate', followHistory);
  // On a fresh document Chrome restores scroll after pageshow. Apply our catalogue position last.
  window.addEventListener('pageshow', event => {
    requestAnimationFrame(() => {
      followHistory();
      if (!event.persisted) restorePlace();
    });
  });
}
