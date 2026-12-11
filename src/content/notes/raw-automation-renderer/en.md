---
title: 'Script-driven Lightroom: a background renderer'
slug: script-driven-lightroom
description: How RAW Automation turns Lightroom Classic into a renderer driven by Python scripts, with no clicking for each trial of the adjustments.
date: 2026-12-09
project: raw-automation
---

Batch editing in Lightroom usually means clicking: move a slider, look at the preview, change it again. RAW Automation turns this around. Scripts steer and Lightroom Classic renders.

## A worker in the background

Once per session, a plugin command in Lightroom starts the renderer. From then on, the plugin’s worker takes jobs in the background, and Lightroom stays open instead of starting for each photo. One worker runs the queue, one job at a time.

## Trial after trial, no clicks

A session starts with one-time copies of the RAW files and a saved base recipe. Every trial returns to the base state and applies the recipe plus the adjustments passed in, such as `Exposure2012`, `Shadows2012` or `Temperature`. Parameters left out of a trial don’t inherit values from the previous one. An agent reviews the previews and sends the next settings with a script, so the Lightroom interface isn’t needed for each iteration. The full render comes only after a variant is chosen.

## A bridge through a Lua file

The plugin has no JSON parser and no network connection. A Python script turns a job written in JSON into a local Lua file that the plugin loads. The result of each render comes back as JSON, and the images go to a folder of their own, so earlier results stay untouched.

## When something goes wrong

A timeout on the script’s side leaves the job to be checked; it does not cancel the work. After a crash, the job file stays behind as a trace. Nothing resumes partial jobs automatically: the response and the partial result come first.

## Where it stands

The workflow was checked on two SRW files from a Samsung NX1000 in a full-spectrum workflow, with a camera profile and the Pink&Blue variant. The results are 5472 × 3648 px JPEGs. This checks the workflow itself, not finished photo optimization.
