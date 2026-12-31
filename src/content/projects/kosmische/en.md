---
title: Kosmische — a synthesizer for the browser, Windows, Android and VST3
category: Synthesizer
summary: Two oscillators, a 16-step sequencer, a ladder filter, two LFOs, delay and reverb.
about: 'a synthesizer with two oscillators and a 16-step sequencer. It plays in the browser, on Windows and Android, and in a DAW as a VST3 plugin.'
description: A synthesizer with two oscillators, a 16-step sequencer and a ladder filter. It runs in the browser, on Windows and Android, and as a VST3 plugin.
---

Kosmische is a synthesizer with a 16-step sequencer. A handful of notes can sound a little different on every pass. As the sequencer comes back to the first beat of the bar, the filter is still opening and echoes of the last phrase are still ringing out.

[Play in your browser](https://kosmische.okej.app/) or [get the Android app on Google Play](https://play.google.com/store/apps/details?id=app.okej.kosmische). On Windows, Kosmische runs as a standalone app or as a VST3 plugin in your DAW.

## Six notes and an echo

Choose **Orbital Beacon** and press **PLAY**. If the sequencer has kept a melody you edited earlier, use **BANK → LOAD PATTERN** to bring back the factory sequence.

Six of the sixteen steps light up. At 60 BPM, the loop lasts four seconds. The first echo comes back after 750 milliseconds, exactly three steps later. Turn **MIX** in the **DELAY** section all the way down, then slowly bring it back up. Listen for which notes come from the sequencer and which ones the echo fills in.

Now switch on the second step. It has the same pitch as the first, so the first note lasts longer. Drag the second step up and you’ll hear two distinct notes. You can also tie the last step of the loop to the first. Turn on all sixteen steps at the same pitch and you get a continuous drone.

**REV** reverses the sequencer right where it is. Try it halfway through a phrase. The melody starts retracing its steps while the echoes of the earlier notes keep playing.

## From a pure tone to noise

Each of the two oscillators can generate a sine, sawtooth or pulse wave, or noise. In **Orbital Beacon**, the first plays a rounded sawtooth and the second adds a sine an octave higher. In **Magnetosphere**, waves of noise swell and recede over a low, steady tone.

Switch an oscillator to noise and two sliders change jobs. **DENS** sets how often bursts of noise occur and **LEN** sets their duration. Short, sparse bursts sound like individual crackles. Make them longer and they begin to overlap.

Both oscillators feed a ladder-style low-pass filter. One envelope shapes the volume of each note and another opens the filter.

Return to **Orbital Beacon** and let the loop play for two minutes. The first low-frequency oscillator (LFO) takes about 91 seconds to open and close the filter. The second varies how much of the echo feeds back into the delay over a cycle of about 67 seconds. The four-second phrase plays more than 22 times before the filter completes a single cycle.

## What to keep and what to randomize

**RND PAT** generates a new sequence in the selected scale. **RND PTCH** keeps the notes and randomizes the sound. Once you have a rhythm you like, you can hear how the same phrase plays with different oscillator and filter settings.

Save a preset in **BANK**, or use **SHARE CURRENT SOUND** to send someone a link. The link holds the sound, notes, active steps, tempo, scale and playback direction, including any unsaved edits. Anyone who opens it can play the phrase and make it their own. Later edits on your device leave the shared version intact.

## LIVE – playing one instrument together

In the browser and the Android and Windows apps, you can join an open session or invite friends to a private one with a code. Kosmische calls a session an orbit. Everyone plays their own sequence and shares a tempo, scale and sound.

If two of you are playing and one opens the filter while the other closes it, the cutoff for both voices lands halfway between your two settings. A second line on the slider shows the shared value. Each player sets their own delay and reverb mix, so one part can sound close while another sits far in the background.

Switch to **LISTEN** to hear the others and work on your part without changing what they hear. To keep a performance, use **REC** to capture up to 42 seconds of the whole mix as a 24-bit WAV file.

## Kosmische in Ableton Live

In the VST3 plugin, you can switch between the built-in sequencer and MIDI notes from your DAW. The plugin and the standalone Windows app share a preset bank on the same computer.

Kosmische exposes 81 parameters. To add them to the device panel in Ableton Live, turn on **Configure**, then choose **SYS → DAW PANEL → TOUCH ALL PARAMETERS** in the plugin. You can now map individual controls to macros and keep the layout with **Save as Default Configuration**.

## One engine, four releases

The same C++20 DSP engine generates the sound in all four versions. On Windows and Android, the Flutter interface calls it through FFI. In the browser, the engine runs as WebAssembly. In the JUCE 9 plugin, WebView2 displays the Flutter Web interface, which talks to the engine through JavaScript.

A fix to the filter reaches all four versions. During development, a script selects tests based on the files that changed. Before a release, I run the full suite from scratch.

## Inspiration

The project is inspired by [Kosmische by zrnsm](https://github.com/zrnsm/kosmische). The C++ engine, the Flutter interface and the JUCE plugin are independent code.
