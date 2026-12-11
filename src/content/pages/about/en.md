---
title: About
description: How the okej.app projects come together – one job per project and tests before every release – and what this site runs on.
---

I build small tools and instruments: browser extensions in Svelte, a synthesizer in C++ and Flutter, and photo automation in Python. All of these projects are built together with AI agents.

## How I work

Each project does one thing. Before anything reaches people, it goes through tests: the extensions run in a real browser against local copies of pages, the synthesizer has tests for the engine, the JS bridge and the interface, and the photo automation checks the file copies, the parameters read back from Lightroom and the finished JPEGs.

## This site

okej.app is built with SvelteKit, the same framework as the interfaces of my extensions. Its pages are generated ahead of time as static HTML, work without JavaScript and come in Polish and English. The look borrows from modular synthesizers: each project is a module in a rack.
