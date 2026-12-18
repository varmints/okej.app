---
title: 'A warmer Kosmische: tape echo, drift and a reverb that sings'
slug: kosmische-warmer-sound
description: December changes in the Kosmische engine. A tape echo, oscillators that drift slightly, a saturating filter, long notes, a reverb that rings in the notes being played, and new LFO targets.
date: 2026-12-30
project: kosmische
draft: true
---

In December, the changes in Kosmische were mostly about sound. None of them adds a new slider. The same presets simply sound warmer and more alive.

## A tape echo

The first echo is an exact copy of the sound, and the repeats after it go round a tape loop. Slow wow and fine flutter shift each pass by a few cents, more with a longer **TIME**. Loud repeats at a high **FDBK** saturate softly, as on tape, instead of building up to a hard clip.

## Oscillators that drift

As in an analog synth, each of the two oscillators wanders from its tuning by at most 3 cents either way. Every 2–6 seconds, it glides towards a new random target. Unisons, octaves and fifths beat slowly, and held notes breathe. In a LIVE orbit, every voice drifts on its own, so several people playing the same note beat against each other.

## A warmer filter

The ladder filter’s input now saturates as a transistor ladder’s does. A quiet oscillator passes unchanged, and a loud one rounds off into a denser, warmer sound. So the **LEVEL** slider also works as drive. Near the end of the **Reso** range, the filter starts to sing a pure tone.

The cutoff follows half of each note’s interval: an octave up opens the filter by half an octave, an octave down closes it as much. High notes keep their brightness, and low ones darken.

## Long notes

A step followed by a step on the same note doesn’t close the gate halfway, and the next one doesn’t attack again. A run of such steps sounds as one long note, and sixteen identical steps make a drone that lasts until **STOP**. About one in three **RND PAT** sequences now has at least one long note.

## A reverb that sings

Beside the reverb, twelve strings, one per pitch name, ring like a sitar’s sympathetic strings. Only the strings of notes played in the last 10 seconds are excited, so the reverb tail blooms in the harmony of the sequence.

**SIZE** at 100% freezes the reverb: the tail that sounds at that moment rings on without end and lets no new sound in. Play over it with a lower **MIX**, or press **STOP** and keep just the wash of sound. Below 100%, the reverb slowly fades again.

## More from the LFOs

The LFOs have new targets: the pitch of both oscillators at once, as when tape speed changes, the oscillators’ timbre, the volume, the first LFO’s depth driven by the second, and FM, where the second oscillator modulates the frequency of the first. There are two new shapes too: the smooth, random **Drift** and the falling **Saw**. **FREQ** goes down to 0.01 Hz, so one cycle can last 100 seconds. Modulation slows before the end of a range and turns back instead of stopping at the limit.

[Play in the browser](https://kosmische.okej.app/) or get the app from [Google Play](https://play.google.com/store/apps/details?id=app.okej.kosmische).
