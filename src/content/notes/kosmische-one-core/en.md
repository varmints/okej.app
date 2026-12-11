---
title: 'A C++20 synth: browser, Android and VST3 from one core'
slug: cpp20-synth-one-core
description: Kosmische has one C++20 DSP engine, shared by Flutter apps for Windows and Android, a WebAssembly build in the browser and a VST3 plugin.
date: 2026-12-09
project: kosmische
---

Kosmische runs in four places: a Windows app, an Android app, the browser and a DAW, as a VST3 plugin. Every time, the same code plays: one C++20 DSP engine.

## A core with a C API

The engine lives in `core/` and exposes a C API. In the standalone apps, sound goes out through miniaudio. Every platform talks to the engine through the same contract.

## Three ways into one engine

- **Windows and Android.** The Flutter interface drives the engine through `SynthController`, which calls the native library through FFI.
- **Browser.** The same engine, compiled to WebAssembly with Emscripten. Flutter uses it through a JS/WASM backend.
- **VST3.** The JUCE 9 plugin links the engine statically and shows the Flutter Web interface in WebView2. A JS bridge connects the interface to the engine.

## What it buys

A change to the sound reaches every release at once, and the engine tests check one codebase instead of four. The price is a little more work when building: hot reload does not reload native libraries or WASM, so after a C++ change the app has to be restarted.

## Tests that don’t repeat work

The `test_changed.ps1` script picks stages from the files that changed, from formatting and the DSP tests through the JS bridge tests and Flutter analysis to the tests of the LIVE room server. A stage that passed on identical inputs is skipped. A stage’s fingerprint covers the files it reads, the Flutter and Node versions and the built files it uses. Before a release, every stage runs again with `-Force`.
