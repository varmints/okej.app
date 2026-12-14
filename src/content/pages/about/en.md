---
title: About
description: What I build, how I work – one job per project and tests before every release – and what this site runs on.
---

I build small tools and instruments: browser extensions in Svelte, a synthesizer in C++ and Flutter, and photo automation in Python. The projects differ, but they follow the same rules: each one does one thing, and it goes through tests before it reaches anyone.

## Projects

- **[Endlessly](/en/projects/endlessly)** – a Chrome, Edge and Firefox extension that answers YouTube’s “Continue watching?”, so music and videos keep playing.
- **[BeFox&Sleep](/en/projects/befox-and-sleep)** – a Chrome extension for working with an Instagram account: follow queues, stories, welcome messages and analysis of your data export.
- **[Kosmische](/en/projects/kosmische)** – a synthesizer with two oscillators and a 16-step sequencer. It plays in the browser, on Windows and Android, and in a DAW as a VST3 plugin.
- **[RAW Automation](/en/projects/raw-automation)** – a Lightroom Classic plugin and Python scripts for batch RAW editing, with no clicking for each trial of the adjustments.

## How I work

Each project does one thing. Endlessly deals only with YouTube’s “Continue watching?” prompt, and RAW Automation only hands settings to Lightroom and collects the finished files. That makes it easy to say what a project does and what it doesn’t, and easy to check.

Before anything reaches people, it goes through tests:

- the extensions run in a real browser against local copies of pages, and every visual change to Endlessly ends with a look at nine screenshots: three skins in light and dark, plus German, Polish and Arabic,
- the synthesizer has tests for the DSP engine, the JS bridge and the interface; a script runs only the stages a change affects, and every stage again before a release,
- the photo automation checks the file copies, the parameters read back from Lightroom and the finished JPEGs.

The project descriptions stick to what works today. When something isn’t built yet, the project’s page says so plainly, as the RAW Automation page does.

## Notes

In the [notes](/en/notes) I describe single solutions from the projects: how Endlessly keeps playback going, how one codebase gets three skins, how one C++ engine plays in four places and how Lightroom renders in the background. Each note says what the code does, why it does it that way and where its limits are. New notes also go to the [RSS feed](/en/rss.xml).

## This site

okej.app is built with SvelteKit, the same framework as the interfaces of my extensions. Its pages are generated ahead of time as static HTML, work without JavaScript and come in Polish and English. The main address picks the language by itself: Polish for visitors from Poland, English for everyone else.

The look borrows from modular synthesizers: each project is a module in a rack, with an LED in its own color and knobs, and a patch cable connects the modules. Headings are set in Barlow Condensed, the text in Fraunces, and dates and numbers in DM Mono. The oscilloscope on the home page responds to clicks.
