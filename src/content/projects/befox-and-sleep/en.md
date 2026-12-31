---
title: BeFox&Sleep — an Instagram extension for Chrome and Edge
category: Instagram extension
summary: Follow queues, stories, welcome messages and analysis of your data export.
about: 'a Chrome and Edge extension for managing Instagram follow queues, watching stories, sending welcome messages and analyzing your data export.'
description: A Chrome and Edge extension that runs follow and unfollow queues, watches stories, sends welcome messages and analyzes your Instagram data export.
---

BeFox&Sleep automates tasks on Instagram. The extension can follow accounts from a queue, unfollow selected profiles, watch stories, send welcome messages and react to posts. It also helps you analyze connections between accounts. More at [befoxandsleep.okej.app](https://befoxandsleep.okej.app/).

Install BeFox&Sleep for [Chrome](https://chromewebstore.google.com/detail/instagram-unfollow-non-fo/iokjdmcjdjbpmgedgbjffpoojclbclll) or [Microsoft Edge](https://microsoftedge.microsoft.com/addons/detail/instagram-unfollow-nonfo/mmjceobclnmlggghdijaggcmnckohnel).

## Queues and pauses

Following uses the queue you prepare. Candidates can be typed in, imported, collected from the authors of posts in your feed or from the people who liked a chosen post. When Instagram limits actions, the automation pauses for three hours and then continues. An unconfirmed action is skipped and checked again the next time its profile comes up; the action log notes it.

## Data export

The extension reads the ZIP archive of your Instagram data download in a separate worker. A missing or damaged part rejects the whole import before any queue changes.

## How it is built

One runtime in the service worker owns the work and one versioned application state. The interface pages send typed commands and display validated snapshots of the state; they never write anything themselves. Actions on the Instagram page go through one adapter that is injected for single steps, with no permanent content scripts. The interface uses Svelte 5, Tailwind and DaisyUI, and WXT builds the extension.

A license key unlocks the premium features; the extension verifies it with Gumroad over HTTPS.

Instagram must be displayed in English. The automation does not guarantee account safety or protection against Instagram restrictions.
