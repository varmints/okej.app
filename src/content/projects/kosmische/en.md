---
title: Kosmische — a synthesizer for the browser, Windows, Android and VST3
category: Synthesizer
summary: Two oscillators, a 16-step sequencer, a ladder filter, two LFOs, delay and reverb.
description: A synthesizer with two oscillators, a 16-step sequencer and a ladder filter. It runs in the browser, on Windows and Android, and as a VST3 plugin.
knobs: [Osc, Cutoff, Res]
---

Kosmische is a synthesizer with two oscillators, a 16-step sequencer, a ladder-style low-pass filter, two envelopes, two LFOs, delay and reverb. You can play it in the browser at [kosmische.okej.app](https://kosmische.okej.app/), in the Android app from Google Play, in the Windows app, or in a DAW as a VST3 plugin for Windows.

## One engine, four releases

One C++20 DSP engine with a C API makes the sound. The Windows and Android apps have a Flutter interface that calls the engine through FFI. In the browser, the same engine runs as WebAssembly. The VST3 plugin, built on JUCE 9, shows the Flutter Web interface in WebView2 and talks to the statically linked engine through a JS bridge. LIVE mode uses a room relay server written in TypeScript on Node 24.

## In a DAW

Kosmische has 81 parameters. Ableton Live fills its device panel automatically only for up to 64, so the plugin has a SYS / TOUCH ALL PARAMETERS command. Turn on Configure, use the command and save the layout as the default.

## Tests

The test script picks stages from the files that changed: formatting, the DSP engine and JS bridge tests, Flutter analysis and tests, and the server tests. A stage that passed on identical inputs is skipped. Its fingerprint covers the files it reads, the Flutter and Node versions and the built files it uses.

## Inspiration

The project is inspired by [Kosmische by zrnsm](https://github.com/zrnsm/kosmische). The C++ engine, the Flutter interface and the JUCE plugin are independent code.
