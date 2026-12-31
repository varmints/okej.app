---
title: About
description: Who I am, what I build and how I work – one job per project and tests before every release – and how to start working with me.
---

I’m Kamil, and I build small tools, instruments and games. I pick the technology to fit the goal, not the other way round: the browser extensions are written in Svelte, the synthesizer in C++ and Flutter, and the photo automation in Python. The next project may need something else entirely, and that’s fine with me. They all follow the same rules: each one does one thing, and it goes through tests before it reaches anyone.

I’m happy to join a new project or start working together. If you have an idea or a problem to solve, [write to me](mailto:support@okej.app).

## Projects

- **[Kosmische](/en/projects/kosmische)** – a synthesizer with two oscillators and a 16-step sequencer. It plays in the browser, on Windows and Android, and in a DAW as a VST3 plugin.
- **[BeFox&Sleep](/en/projects/befox-and-sleep)** – a Chrome and Edge extension for managing Instagram follow queues, watching stories, sending welcome messages and analyzing your data export.
- **[The Last Cut](/en/projects/the-last-cut)** – a two-player game based on the iterated prisoner’s dilemma.
- **[Endlessly](/en/projects/endlessly)** – a Chrome, Edge and Firefox extension that answers YouTube’s “Continue watching?”, so music and videos keep playing.
- **[RAW Automation](/en/projects/raw-automation)** – a Lightroom Classic plugin and Python scripts for batch RAW editing, with no clicking for each trial of the adjustments.

## How I work

Each project does one thing. Endlessly deals only with YouTube’s “Continue watching?” prompt, and RAW Automation only hands settings to Lightroom and collects the finished files. That makes it easy to say what a project does and what it doesn’t, and easy to check.

Before anything reaches people, it goes through tests:

- the extensions run in a real browser against local copies of pages, and every visual change to Endlessly ends with a look at nine screenshots: three skins in light and dark, plus German, Polish and Arabic,
- the synthesizer has tests for the DSP engine, the JS bridge and the interface; a script runs only the stages a change affects, and every stage again before a release,
- the photo automation checks the file copies, the parameters read back from Lightroom and the finished JPEGs.

The project descriptions stick to what works today. When something isn’t built yet, the project’s page says so plainly, as the RAW Automation page does.

## What the notes cover

In the [notes](/en/notes) I describe single solutions from the projects: how Endlessly keeps playback going, how one codebase gets three skins, how one C++ engine plays in four places and how Lightroom renders in the background. Each note says what the code does, why it does it that way and where its limits are. New notes also go to the [RSS feed](/en/rss.xml).

## This site

okej.app is built with SvelteKit, the same framework as the interfaces of my extensions. Its pages are generated ahead of time as static HTML, work without JavaScript and come in Polish and English. The main address picks the language by itself: Polish for visitors from Poland, English for everyone else.

Each project has its own geometric cover. On the home page you can switch from covers to an index that lists the platforms. Headings use Archivo and body text uses Space Grotesk.
