---
title: 'Kosmische saves presets, shares them in a link and records'
slug: kosmische-bank-links-rec
description: A preset bank of your own with backups, links that hold a whole preset, and REC, which saves 42 seconds of the mix to a WAV file.
date: 2026-11-04
project: kosmische
---

Over the last two weeks, Kosmische learned to keep what was played on it. There are three new things: the **BANK** panel, preset links and **REC**.

## BANK

A preset stores the sound, the steps, the tempo, the scale and the playback direction. **SAVE AS NEW** creates a preset, **SAVE CHANGES** overwrites the one being edited, and there are **RENAME** and **DELETE**. When the sound differs from the saved one, an asterisk appears beside the preset name.

**UNDO** reverts loading a preset, **RND PAT** or **RND PTCH**. The current state is kept shortly after every change, so after a restart the app plays exactly what it played.

Saving is careful. The bank keeps the previous version as a copy, sets damaged files aside, and never overwrites a bank it cannot read or one that a newer version of the app wrote. **BACKUP** writes every preset to a dated JSON file. **IMPORT** only adds: presets already in the bank are skipped and repeated names get new ones.

## A whole preset in a link

The first version of sharing kept presets on a server. Since 2 November, the whole preset fits in the link itself, in the part of the address after `#`, which the browser never sends to the server. The format is binary, versioned and checked with CRC-32. Sharing needs no server, and a link works as long as the app does.

An opened link loads the shared sound with its sequence at once. In a LIVE orbit, the preset waits in a preview, so it doesn’t suddenly change the sound for everyone. From the preview, you can play it or save it to the bank.

## REC

**REC** records everything the device plays, including other people’s voices in an orbit, to a 24-bit WAV file. A take lasts up to 42 seconds, and the button counts down the time left.

The audio thread only copies finished blocks of sound into a buffer. A separate thread writes them to disk, so recording causes no gaps in the sound. On Android and Windows, a finished take is saved where you choose through the system dialog; in the browser, it goes to your downloads. In the VST3 plugin **REC** does nothing, as the music production program records.

Kosmische is free and has no in-app purchases. Get the Android app from [Google Play](https://play.google.com/store/apps/details?id=app.okej.kosmische), or play in the browser at [kosmische.okej.app](https://kosmische.okej.app/).
