---
title: Software that doesn’t fight for your attention
slug: software-that-doesnt-fight-for-your-attention
description: Why I like building software you can forget about. A few thoughts on music, one extra click and when Endlessly and BeFox&Sleep should leave you alone.
date: 2026-12-29
---

Some apps remind me they exist every day. They send notifications, put little red dots on things, suggest new features and ask if I’m sure I want to quit.

Then there are the ones I install, set up once and forget about. I only remember they’re there when they stop working.

Those are my favourite kind to build.

## Just one more click

I often listen to music while I work. I open YouTube Music, pick something I’m in the mood for and get back to work. A while later, the music stops.

“Continue watching?”

I have to find the right browser tab, confirm that I’m still here and get back to what I was doing.

It takes a few seconds. It hardly qualifies as a problem. And yet every time it happens, I have to turn my attention, however briefly, to something I had no interest in doing.

That’s how [Endlessly](/en/projects/endlessly) came about.

The extension keeps YouTube from interrupting playback. If the question comes up anyway, it answers for me. I can close the popup, unpin the icon from my browser toolbar and pretty much never look at it again.

The best possible outcome of installing Endlessly is that the music just keeps playing.

## How much time do you spend in my app?

If I judged the success of Endlessly by the amount of time people spend using its interface, I’d probably have to call the project a failure.

The same goes for how often people open the popup, how many times they click or how often they go back into settings.

In fact, if any of those numbers suddenly went up, the first thing I’d do is check whether I’d broken something.

It’s funny how many digital products are designed to get us to come back more often and stay longer. We get daily streaks, badges, weekly roundups, recommendations and notifications about what we’ve missed.

I understand why those things exist. I’ve just grown increasingly fond of software that lets me get on with something else in peace.

## Leave it running and go to bed

With [BeFox&Sleep](/en/projects/befox-and-sleep), that idea even made it into the name.

The extension automates some of the repetitive work involved in running an Instagram account. You put together a queue of profiles, decide what you want done with them and go about your day.

It sounds simple enough while everything goes to plan.

What happens when Instagram temporarily limits what you can do? What if only half the page loads? How do you know clicking a button actually did what you expected? What happens when the browser puts the process running the extension to sleep?

In each case, you could put up a message asking the user to step in.

Except now you’re sitting at your computer babysitting a program you installed so you wouldn’t have to sit at your computer.

So when Instagram limits activity, BeFox takes a three-hour break and then gets back to work on its own. If it can’t confirm that an action went through, it makes a note in the log and checks again the next time it comes across that profile.

Most of the work on a project like this goes into situations that, with any luck, the person using it will never notice.

## The fine art of doing nothing

One of the more interesting problems I ran into while building Endlessly was figuring out when to leave the player alone.

Imagine you’re listening to music and your phone rings. You hit pause, pick up the phone and a moment later the music starts up again. After all, the extension was supposed to keep the music playing.

Technically, it just did its job.

Of course, the first thing you’ll probably do when you hang up is uninstall it.

So Endlessly needs to know whether the music was playing before the question popped up and whether you’ve interacted with the page in the last few seconds. If you hit pause yourself, the music stays paused.

There’s also an optional timer that stops the music after a period of inactivity. A little odd for an extension called Endlessly, perhaps, but sometimes people fall asleep.

I like design problems like this. They make me think about what I actually promised the person who installed my software.

## What if I also added…

When I’m building an app, I find it very easy to come up with more features.

Endlessly could count how many times it’s kept YouTube from interrupting playback. It could show you how many hours of music you’ve enjoyed thanks to the extension, compile monthly stats, keep an activity log and draw charts.

I could spend a few perfectly enjoyable evenings designing that dashboard.

Why would anyone open it, though?

Every new feature comes with decisions someone has to make. Where should the new setting go? Should it be on by default? How do I describe it? Will it make sense to someone opening the app for the first time?

Then there’s the code to maintain, the translations, the tests and a few more places where things can go wrong.

These days, when I have an idea for a feature, I often write it down and leave it alone for a while. If I still find myself wishing I had it a few weeks later, I come back to it.

Surprisingly often, I forget all about it.

## Some apps I want to spend time in

I’m also building [Kosmische](/en/projects/kosmische), a synthesiser with a sequencer. I can happily spend an entire evening moving sliders and listening to the same few notes change as they loop.

Here I do want people to stick around. I want them to be curious about what happens if they change the scale, run the sequence backwards or dial up a completely random sound.

Doesn’t that contradict what I said earlier?

I think it comes down to what we want to pay attention to at any given moment.

When I open a synthesiser, I want to play with sound. When I put music on while I work, I want to focus on my work. When I hand a few hundred repetitive tasks over to a program, I probably already have something in mind for the time I’ll get back.

In each case, the software can help me do that or get in the way.

## Is it working?

There’s a message I’d love to get from someone who uses Endlessly one day.

“I forgot I had it installed. It was only when I got a new computer that I remembered YouTube even asks that question.”

I can’t think of a better review.
