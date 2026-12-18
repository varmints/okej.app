---
title: 'LIVE in Kosmische: one orbit, several devices'
slug: kosmische-live-shared-orbit
description: Kosmische has a LIVE mode. Several people play on one bar grid, each their own sequence, and the sound is the average of their settings.
date: 2026-10-21
project: kosmische
---

Kosmische has a new mode: **LIVE**. Phones and computers join one session, which Kosmische calls an orbit. LIVE works in the browser, on Android and on Windows. The VST3 plugin hides it, because there the music production program sets the tempo and the start.

## One grid, your own PLAY

An orbit has one tempo, one scale and one bar grid. **PLAY** and **STOP** stay personal, though. A sequencer joins the grid at the start of a bar, to the sample, the same way on every device.

One button takes you into an open orbit: the server places a newcomer in the fullest open orbit that still has room. A private orbit is set up with a code of your own, and the server never seats strangers in it.

## Every device plays everyone

The server knows nothing about sound. It only passes on changes of settings, steps, starts and stops. Each device plays its own voice and the other players’ voices on its own engine: with their sound, steps, delay and reverb, on the same grid. On a computer, each extra voice takes about 0.7% of real time, in the app and in the WebAssembly build alike.

## Sound by vote

Every sound slider, as well as **TEMPO** and **SCALE**, works as a vote. The orbit plays the average of the settings of those who play, and for switches the majority decides. Beside its own value, a slider shows a second line: the shared one.

Settings count from the bar where someone’s sequencer starts until it stops. Just joining an orbit changes nothing for anyone.

Steps stay personal. Each place in the orbit plays in a register of its own, so the same step from several people adds up to a harmony. To keep random sequences from clashing, an orbit has one root note. Every device fits the steps of all voices to the orbit’s scale, and **RND PAT** starts a sequence on that note. Your own steps come back when you leave the orbit.

## A shared space

When two or more people play, echo and reverb become one shared space. **TIME**, **FDBK**, **SIZE** and **DAMP** are averaged too, but everyone sets **MIX** in the **DELAY** and **REVERB** sections for themselves. One part can sound close and another far in the background. Dry voices are spread across the stereo field by place.

At the end of each device’s chain, a limiter keeps the sum of several voices below full scale. Alone, it is off, so solo playing and the VST3 plugin sound exactly as before.

## When the network fails

After a dropped connection, the app returns to the same place in the orbit and rebuilds the grid as on a first join. In an orbit, **RND PTCH** waits a while between uses, longer with more people, so the shared sound doesn’t jump all the time.

[Play in the browser](https://kosmische.okej.app/) and choose **LIVE** in the side strip.
