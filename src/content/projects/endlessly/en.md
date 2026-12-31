---
title: Endlessly — the extension that answers YouTube’s “Continue watching?”
category: Browser extension
summary: Answers YouTube’s “Video paused. Continue watching?” prompt, so music and videos keep playing.
about: 'a Chrome, Edge and Firefox extension that answers YouTube’s “Continue watching?”, so music and videos keep playing.'
description: A Chrome, Edge and Firefox extension that answers YouTube’s “Continue watching?” prompt. It asks only for the storage permission and sends nothing anywhere.
---

Endlessly answers YouTube’s “Video paused. Continue watching?” prompt, so music and videos keep playing. It works on `www.youtube.com` and `music.youtube.com`, asks only for the `storage` permission and sends nothing anywhere.

Install Endlessly for [Chrome](https://chromewebstore.google.com/detail/endlessly-youtube-i-youtu/akdchfbnnblecnmhneogokjnkclgpind), [Microsoft Edge](https://microsoftedge.microsoft.com/addons/detail/endlessly-youtube-i-yout/monhoafaaipibnkigjfklfjpphaopmfb) or [Firefox](https://addons.mozilla.org/en-US/firefox/addon/endlessly-youtube/).

## How it works

1. **Prevent.** YouTube decides that the viewer is away from the time of the last input, which the page keeps in `window._lact`. A script running in the page refreshes it every five minutes while Endlessly is on for that site, so the prompt usually never appears.
2. **Answer.** If the prompt appears anyway, a content script clicks its confirm button and, when YouTube doesn’t resume on its own, starts the video again. It acts only when nobody has touched the page in the last three seconds and the video was playing until the prompt paused it. A video the user paused stays paused.
3. **Stop, if asked.** An optional play limit, from 1 to 12 hours, pauses the video once it has played that long with no break and no input in the tab. Any click, key press or pause of at least a minute starts the count again.

## The popup

The popup has a master switch and one switch per site. A gear opens the settings page with the play limit. Settings sync with the browser account.

Each build looks like part of its browser: the popup uses Material 3 in Chrome, Fluent 2 in Edge and Acorn in Firefox. The extension is translated into every Chrome Web Store language.

## Under the hood

WXT builds one source tree for Chrome (which also covers Brave, Opera, Vivaldi and Arc), Edge and Firefox 142 or later. The popup is written in Svelte 5 with Tailwind 4. Tests run the production build in Chromium against local copies of YouTube pages.
