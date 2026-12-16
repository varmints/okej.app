---
title: How Endlessly answers YouTube’s “Continue watching?”
slug: how-endlessly-answers-youtube
description: The three steps of Endlessly — keeping the last-input time fresh, answering the prompt when it appears anyway, and an optional play limit — and where each one stops.
date: 2026-12-09
project: endlessly
---

Anyone who plays music on YouTube or YouTube Music for a few hours knows the prompt “Video paused. Continue watching?”. Endlessly deals with it in three steps, and each of them has clear limits.

## Prevent the prompt

YouTube decides whether the viewer is still there from the time of the last input. The page keeps that time in `window._lact`. A script that Endlessly runs in the page refreshes the value every five minutes while the extension is on for that site. In practice, the prompt usually never appears.

That is why the popup shows no count of answered prompts. With the keep-alive working, the count would stay at zero and look like a fault.

## Answer, but only when it should

If the prompt appears anyway, a content script clicks its confirm button and, when YouTube doesn’t resume on its own, starts the video again. It does so only when both conditions hold:

- nobody has touched the page in the last three seconds,
- the video was playing until the prompt paused it.

So a video that the user paused stays paused.

## Stop, if you want it to

Endless playback is not always the goal, for example when someone falls asleep to music. An optional play limit, from 1 to 12 hours, pauses the video once it has played that long with no break and no input in the tab. Any click, key press or pause of at least a minute starts the count again.

## Few permissions

Endlessly works only on `www.youtube.com` and `music.youtube.com`, asks only for the `storage` permission and sends nothing anywhere. The site switches and the play limit sync with the browser account through `storage.sync`.

Install Endlessly for [Chrome](https://chromewebstore.google.com/detail/endlessly-youtube-i-youtu/akdchfbnnblecnmhneogokjnkclgpind), [Microsoft Edge](https://microsoftedge.microsoft.com/addons/detail/endlessly-youtube-i-yout/monhoafaaipibnkigjfklfjpphaopmfb) or [Firefox](https://addons.mozilla.org/en-US/firefox/addon/endlessly-youtube/).
