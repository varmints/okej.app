---
title: RAW Automation — script-driven batch RAW editing in Lightroom Classic
category: Photo automation
summary: 'Batch RAW editing: a script sets the parameters, Lightroom renders in the background.'
about: 'a Lightroom Classic plugin and Python scripts for batch RAW editing, with no clicking for each trial of the adjustments.'
description: A Lightroom Classic plugin and Python scripts for batch RAW editing. A script sets the develop parameters and Lightroom renders previews and JPEGs in the background.
---

RAW Automation is a Lightroom Classic plugin and a set of Python scripts for batch RAW editing. The scripts steer and Lightroom renders: the plugin’s worker takes jobs in the background, so trying another set of adjustments takes no clicks in the interface.

## A session, step by step

1. A script opens a session: it makes one-time copies of the RAW files and saves the base recipe.
2. Each trial returns to the base state and applies the recipe plus new adjustments, such as exposure, shadows or color temperature. After a look at the previews, a script sends the next parameters, and the plugin checks that Lightroom accepted them.
3. Once a variant is chosen, the script orders a full-resolution render.

Every render goes to a folder of its own and keeps earlier results. One worker runs the queue, one job at a time.

## A bridge without a network

The plugin has no JSON parser and no network connection. A script turns a job written in JSON into a local Lua file that the plugin loads, and the result of each render comes back as JSON.

## Local masks

A recipe can describe regions of a photo as polygons. The script turns them into native Develop masks, for example to correct a local color cast on a wall and the sky.

## Where it stands

The workflow was checked on two SRW files from a Samsung NX1000 in a full-spectrum workflow, with a camera profile and the Pink&Blue color variant. The results are 5472 × 3648 px JPEGs. Folder watching, a queue of several jobs, automatic resuming, TIFF export and automatic color choices are not built yet.
