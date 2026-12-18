---
title: 'Kosmische in the browser: a faster start and play inside apps'
slug: kosmische-in-the-browser-audioworklet
description: The Kosmische engine now runs on the browser’s audio thread, with no shared memory. The page starts faster, plays in Instagram’s browser too and loads nothing from Google.
date: 2026-11-18
project: kosmische
---

Over the last two weeks, the browser version of Kosmische got a new way to run its engine. The main changes are about where the page works at all and how soon it plays.

## The engine on the audio thread

Until now, the WebAssembly engine needed threads and shared memory. Browsers allow them only on cross-origin isolated pages, and the browsers built into apps, such as Instagram and Facebook, don’t offer that. A link opened from a message stopped at the first loading step.

Now the whole engine runs in an AudioWorklet, the thread where the browser itself computes sound. It needs no shared memory, so it plays in every browser with AudioWorklet, including the ones built into apps. A browser without AudioWorklet shows a notice that opens or copies the address for another browser.

## The interface doesn’t wait for the engine

The Flutter interface loads alongside the engine. The instrument appears at once and takes over the engine when it arrives. If the engine cannot start, the app says why, and **RETRY** tries again without losing the steps, the tempo or a LIVE orbit.

In Chromium-based browsers, the interface itself is now compiled to WebAssembly and draws on a thread of its own. Other browsers get the JavaScript build.

## Nothing from Google

The page no longer loads any files from elsewhere. Flutter’s fallback fonts, which used to come from Google’s servers, are now part of the release. The privacy policy says plainly that Kosmische contacts no font service and no other third party.

## Pages around one instrument

The about page, the privacy policy and the 404 page are plain HTML documents, which search engines and screen readers read too. Moving between them doesn’t shut the instrument down: sound, tempo and a LIVE orbit keep playing. A missing address returns a real 404 error, not the home page.

[Play in the browser](https://kosmische.okej.app/).
