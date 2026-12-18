---
title: 'BeFox&Sleep 0.5: automation that doesn’t stop at every hiccup'
slug: befox-and-sleep-0-5-keeps-going
description: An unconfirmed action or an unexpected Instagram page no longer ends a BeFox&Sleep run. Plus a new side panel look and a Quick start guide.
date: 2026-12-02
project: befox-and-sleep
---

Instagram doesn’t always look the way you expect. A button loads too late, a tab closes, or a click has no visible effect. Until now, each of these ended the automation and waited for the user to decide. Since versions 0.4.0 and 0.5.0, BeFox&Sleep handles them itself and keeps working.

## An unconfirmed action doesn’t stop the run

If the extension cannot confirm a follow, an unfollow, a like or a message, it moves the profile to the end of its list and writes **Not confirmed** in the Action Log. Before it does anything else with that profile, it reads its state again. If an action cannot be confirmed a second time, the profile leaves the list.

An action block from Instagram no longer ends the run either. The automation takes a three-hour break and then carries on.

## A skipped cycle instead of the end

A post without a like button is skipped. When a control is missing, a timeout passes or the tab closes before the first action of a cycle, the extension skips the rest of that cycle. The log says **Cycle skipped**, the profile goes behind the others, and work resumes in the next cycle. Errors while collecting candidates from the feed go to the log and don’t interrupt anything either.

The Instagram page elements the extension uses are kept in one data file, together with the date they were last checked on the live site. When Instagram changes its look, the fix touches one place.

## A new panel and Quick start

Since version 0.3.0, the side panel has a new look, in a light and a dark theme, and the tabs **Run**, **Log**, **License**, **Help** and **Tools**. **Stop** is available on each of them. **Run** counts down to the next cycle, and **Log** filters entries by level and groups them by hour.

Help now opens with a **Quick start** guide. Its shortcuts lead, in order, to the Instagram data export, the ZIP import, the Unfollow step settings and starting the automation. The ZIP import and the unfollow list are available even with the Unfollow step turned off.

BeFox&Sleep is available in the [Chrome Web Store](https://chromewebstore.google.com/detail/instagram-unfollow-non-fo/iokjdmcjdjbpmgedgbjffpoojclbclll).
