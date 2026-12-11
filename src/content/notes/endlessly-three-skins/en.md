---
title: 'One codebase, three skins: Material 3, Fluent 2 and Acorn'
slug: one-codebase-three-skins
description: The Endlessly popup looks like part of Chrome, Edge and Firefox, yet comes from one Svelte 5 and Tailwind 4 codebase. How the skins, the tokens and their checks work.
date: 2026-12-09
project: endlessly
---

The Endlessly popup should look like part of the browser rather than a branded app. So each build gets a skin in its browser’s design language:

- **Chrome**, and Brave, Opera, Vivaldi and Arc: Material 3, as in Chrome’s own menus and bubbles,
- **Edge**: Fluent 2, as in Windows 11 settings and Edge flyouts,
- **Firefox**: Acorn, as in Firefox’s own panels.

All three show the same content in the same order: a master switch, one switch per site, and a footer saying that no data is collected, with the version number. There are no illustrations, no brand colors beyond the toolbar icon and no animation beyond the switch thumb.

## The build picks the skin

The build picks the skin. The `data-skin` attribute on `<html>` selects the set of tokens and the popup component selects the layout. Light and dark follow `prefers-color-scheme`; there is no theme switch.

## Tokens instead of colors

Each skin defines every token in one file, on `:root[data-skin='…']`, with a block for dark mode. Nothing else defines color. Tailwind 4 maps the `--sk-*` tokens through `@theme inline`, so markup uses classes such as `bg-surface`, `text-fg` and `text-accent`. Literal colors in markup are not allowed.

Muted text has one level, and every value reaches WCAG AA (4.5:1) on its background. Hierarchy comes from size and weight, not from fainter text.

## One switch for three skins

The switch is one component for every skin: a `<button role="switch" aria-checked>` with an accessible name. Its geometry and colors come from the `--sw-*` tokens, and CSS logical properties position its thumb, so the switch mirrors by itself in right-to-left languages.

## Checking every change

A visual change ends with a look at nine screenshots: the three skins in light and dark, plus German, Polish and Arabic. Only then do the browser tests of the extension run.
