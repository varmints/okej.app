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

/** @returns The id of the preview that belongs to the current history entry. */
function currentPreview() {
  /** @type {unknown} */
  const state = history.state;
  return state && typeof state === 'object' && 'preview' in state ? state.preview : undefined;
}

/** An open preview has its own history entry, so that Back closes it instead of leaving the page. */
function followHistory() {
  const id = currentPreview();
  for (const dialog of document.querySelectorAll('dialog')) {
    if (dialog.id !== id) dialog.close();
    else if (!dialog.open) {
      dialog.showModal();
      dialog.scrollTop = 0;
    }
  }
}

if (typeof HTMLDialogElement !== 'undefined') {
  // A click ends on the backdrop also when a text selection begins in the dialog and leaves it.
  let pressed = false;
  document.addEventListener('pointerdown', event => {
    pressed = onBackdrop(event);
  });
  document.addEventListener('click', event => {
    if (useBrowser(event) || !(event.target instanceof Element)) return;
    const link = event.target.closest('a[data-preview]');
    if (link instanceof HTMLAnchorElement) {
      const id = link.dataset.preview ?? '';
      if (!(document.getElementById(id) instanceof HTMLDialogElement)) return;
      event.preventDefault();
      // A preview closed a moment ago can still hold its entry, as "close" comes with the next frame.
      if (currentPreview()) history.replaceState({ preview: id }, '');
      else history.pushState({ preview: id }, '');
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
      if (currentPreview() === dialog.id) history.back();
    },
    true
  );
  window.addEventListener('popstate', followHistory);
  // Coming back from the full page, or reloading, shows the preview again.
  followHistory();
}
