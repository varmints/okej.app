---
title: BeFox&Sleep now withdraws old follow requests
slug: befox-and-sleep-cancel-requests
description: The new Cancel requests step in BeFox&Sleep 0.14.0 withdraws follow requests that private accounts never accepted. Where its list comes from and what it leaves alone.
date: 2026-12-16
project: befox-and-sleep
---

A request to follow a private account stays pending until someone accepts, declines or withdraws it. After a few months, hundreds of them can pile up. BeFox&Sleep 0.14.0 has a new automation step for that: **Cancel requests**.

## A list from your data export

The step works from its own **Requests** list. Profiles can be added by hand or taken from the ZIP archive of your Instagram data download. After an import, the extension offers the requests older than 30 days, oldest first, and says how many it left out and why. They join the list only once you confirm.

The 30-day limit comes from data: in the export used to develop this feature, only one of 74 accepted requests had waited longer.

## One request per cycle

The extension withdraws at most one request per cycle. First it opens the profile and checks its state:

- **Requested**: the request is still pending, so it is withdrawn,
- **Following**: it has been accepted in the meantime, so the follow stays,
- **Follow**: there is no request any more, so the profile just leaves the list.

This step unfollows nobody and skips profiles on the Keep list. If a profile still shows Requested after the confirmation, the extension treats it as a limit set by Instagram and takes a break.

A withdrawn profile doesn’t go straight back to the follow queue. It waits as long as it would after an unfollow, 150 days by default.

## Turning it on

The step is off by default. Turn it on in the options, under **Cancel requests**, where you can also set the share of cycles that run it.

Version 0.14.0 is available in the [Chrome Web Store](https://chromewebstore.google.com/detail/instagram-unfollow-non-fo/iokjdmcjdjbpmgedgbjffpoojclbclll).
