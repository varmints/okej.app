---
title: Does honesty pay?
slug: does-honesty-pay
description: What changes when you might meet again? The prisoner’s dilemma, Tit for Tat and how a handful of numbers changed the rules of my game, The Last Cut.
date: 2026-12-31
project: the-last-cut
---

Imagine we could each walk away with £60. All we have to do is agree to cooperate.

You could get £90, though, if you double-cross me at the last minute. I’d get nothing.

There’s just one problem. I have exactly the same option.

If we both try to cheat each other, we get £10 each.

What do you choose?

What if I told you we’d probably be playing again in a minute?

## The prisoner’s dilemma

In 1950, two mathematicians, Merrill Flood and Melvin Dresher, ran an experiment that became one of the best-known problems in game theory. Shortly afterwards, Albert Tucker gave it a name and a story about two suspects under arrest.

The police question them in separate rooms. Each can stay silent or give evidence against the other. If both stay silent, they get short sentences. If one talks and the other keeps quiet, the one who talks walks free and the other spends years in prison. If both talk, they each get a fairly long sentence.

Let’s get back to our money. It’s a bit more pleasant to think about.

| Your decision | I cooperate | I cheat |
| ------------- | ----------: | ------: |
| You cooperate |         £60 |      £0 |
| You cheat     |         £90 |     £10 |

The table shows only what you get.

Suppose you want to make as much money as possible. You don’t know what I’ve decided, but you can work through both possibilities.

If I cooperate, you’re better off cheating me. You get £90 instead of £60.

If I cheat you, you’re still better off cheating me. At least you’ll get £10.

Whatever I do, you have a good reason to be dishonest.

Unfortunately, I’m sitting across the table from you and I’ve just been through exactly the same reasoning.

We leave with a tenner each. We could each have had six times that much.

We both made a rational decision.

## See you tomorrow

I love how little you have to change about this experiment to make it a whole lot more interesting.

Just let us play again.

If I cheat you today, I’ll make an extra £30. By tomorrow, though, you’ll know who you’re dealing with. We might spend the next few meetings going home with a tenner each.

Maybe I can do without that £30 today.

Let’s do the sums.

We cooperate for five rounds. We each earn £300.

In the second scenario, I cheat you the first time we meet. I get £90. For the remaining four rounds you don’t trust me, I’m not taking any chances either, and we get £10 each every time.

I finish with £130.

That extra thirty quid cost me quite a bit.

## The trouble with the last round

Now suppose we know from the start that we’ll play exactly five rounds.

The first four go beautifully. We cooperate, we make money, we trust each other.

Then comes round five.

In a moment we’ll go our separate ways and never meet again. There’ll be no chance to return a favour or get even.

Why exactly would I cooperate with you now?

If all we care about is our own earnings, we’re back where we started. In the last round it pays to cheat.

But if we can both see that coming, what about round four? Nothing I do then will change your decision in round five.

And if that’s the case, what about round three?

We can work our way all the way back to our first meeting. In game theory this is called backward induction. If it’s common knowledge that we’re both rational and all we care about is our own payoff, cooperation falls apart before it even gets started.

Fortunately, in everyday life we rarely get advance notice that this is the last time we’ll ever talk to a neighbour, buy something at the corner shop or take our car to the same mechanic.

## Tit for Tat

Around 1980, Robert Axelrod, a political scientist at the University of Michigan, organised a computer tournament.

He invited researchers to write programs that would play the prisoner’s dilemma against each other over and over. Each program could look back at earlier rounds to decide what to do next.

You can imagine some fairly elaborate approaches. Estimating the odds of betrayal, looking for patterns, trying to identify the other player’s strategy, testing how much you can get away with.

The winning program was submitted by Anatol Rapoport. He called it _Tit for Tat_.

You can describe how it works in two sentences.

1. Cooperate in the first round.
2. In every round after that, do what the other player did in the previous round.

That’s it.

Axelrod held a second tournament. This time the entrants knew the results of the first one and could design strategies to beat the winner.

_Tit for Tat_ won again.

There’s something I particularly like about this strategy. It never cheats first, it responds to dishonesty immediately and it’s just as quick to forgive.

All you have to do is go back to cooperating.

Curiously, in the classic prisoner’s dilemma, _Tit for Tat_ can never outscore the person it’s playing against. It can draw or lose. Yet it can win the whole tournament because in so many of its matches both players do very well.

That’s worth thinking about for a moment.

## What if I made a game out of it?

I recently started working on [The Last Cut](/en/projects/the-last-cut), a two-player game based on the iterated prisoner’s dilemma. “Iterated” just means you play it over and over.

You play a pair of thieves. You have up to a minute to collect loot together, then you each decide in secret how to split it.

All the numbers at the beginning of this piece come from the game.

If you cooperate, you each get 60% of the value of the shared loot. The extra 20% is a bonus for working together. Cheat an honest partner and you get 90% while they go home empty-handed. If you both try to cheat, you get 10% each.

Once we’ve split the loot, we find out whether the police caught us. If they did, the game ends and we keep everything we’ve earned so far. Otherwise we meet again.

The odds of getting caught start at 15% and climb to 45% over the course of a minute. Each alarm adds another five percentage points. We can leave early. But have we got time to check that last room?

We can both see the risk going up. Neither of us knows when we’re making our last decision.

I wanted very much to keep it that way.

## How I got the maths wrong in my own game

There was a fairly serious problem with the first few versions of the rules.

I was paying far too well for dishonesty.

In one early version you got 60 points for mutual cooperation, 150 for successfully cheating someone and 20 each if you both cheated.

It seemed reasonable enough at first glance. Plenty of temptation, a hefty price for being gullible and a decent reward for working together.

Then I did a little arithmetic.

If we cooperate for two rounds, we each make 120 points. If we agree that I’ll cheat you first and then you’ll cheat me, we each make 150.

I’d invented a game about building trust in which two people working well together ought to arrange to take turns betraying each other.

I wanted to see what would happen if I let a few simple programs play by those rules.

I set up five strategies.

- **Honest** always cooperates.
- **Cheat** always betrays the other player.
- **Random** flips a coin before every decision.
- **Tit for Tat** starts by cooperating and copies the other player’s last move.
- **Grudge** cooperates until the first betrayal. After that it never forgives.

With the original payoffs, Cheat won. It won at every probability of playing another round that I tested.

So I changed a few numbers and ran the simulation again.

I made life a little easier for myself in this experiment. After each round I gave us a fixed two-in-three chance of meeting again. Here’s how the strategies did on average per round with the current payoffs.

| Strategy    | Average points |
| ----------- | -------------: |
| Grudge      |           45.3 |
| Tit for Tat |           44.7 |
| Cheat       |           44.6 |
| Random      |           42.4 |
| Honest      |           42.0 |

You’d struggle to draw a particularly optimistic conclusion about human nature from those results. Especially given that the experiment had yet to involve a single human being.

I was delighted, though.

Three very different strategies came out almost level. Depending on who you meet, any one of them might be a good idea.

Of course, just changing the mix of players in a tournament like this can change the standings. In a room full of honest people, Cheat is going to have a very good day.

## What if it was a mistake?

In the classic repeated prisoner’s dilemma, at the end of each round you know exactly what the other person decided.

In real life it’s a little trickier.

Someone hasn’t replied to your message. Are they ignoring you or did they simply forget?

A friend hasn’t paid you back when they said they would. Are they taking advantage of your patience or have they fallen on hard times?

Someone’s taken credit for your work. Did they do it deliberately or did they have no idea how much you contributed to the project?

I started wondering what would happen if I introduced a little of that uncertainty into the prisoner’s dilemma.

In every round of The Last Cut there’s one particularly valuable item to find. Whoever finds it can put it in the shared bag or slip it into their own pocket.

All the other player sees is that the item is missing.

Maybe neither of us found it. Maybe it’s been in my pocket for the last thirty seconds.

The game will never tell you.

Now imagine we’ve spent three rounds sharing everything we’ve managed to collect. In round four the most valuable item is missing. In round five it’s missing again.

How long will you keep taking my word for it?

## How much does forgiveness cost?

Tit for Tat has a weakness that becomes particularly obvious once you allow for the possibility of a mistake.

Imagine we’re both playing Tit for Tat and we’ve been happily cooperating for a long time.

At some point I hit the wrong button by accident.

| Round | Me               | You       |
| ----- | ---------------- | --------- |
| 1     | Cooperate        | Cooperate |
| 2     | Cheat by mistake | Cooperate |
| 3     | Cooperate        | Cheat     |
| 4     | Cheat            | Cooperate |
| 5     | Cooperate        | Cheat     |
| 6     | Cheat            | Cooperate |

We could keep this up until the end of time.

We’re both convinced we’re just responding to what the other person did. Neither of us wants to start a fight. Every other round, each of us tries to cooperate.

All it took was one stray click.

One way out is a more forgiving version of Tit for Tat that occasionally responds to betrayal with cooperation.

Of course, that gives someone a chance to take advantage of our generosity again.

I love the moment when, halfway through solving a maths problem, I find myself asking the sort of questions I might come away with after a session with a therapist.

## Does honesty pay?

I can change the size of the reward, the likelihood of another meeting, how much information is available and how readily a computer opponent forgives. Then I can run thousands of simulations to find out when cooperation starts to pay.

I’ll have a much harder time predicting what the person on the other side of the screen will do.

Maybe they’ll want to make as much money as possible. Maybe they’ll find the idea of cheating another person out of a few virtual coins genuinely unpleasant. Maybe the first time somebody betrays them they’ll give up every penny they might earn from then on just to get even.

A morning game with a stranger might also turn out very differently from an evening game with an old friend.

The Last Cut is still in early development. I’ve got a working game, a handful of computer strategies and quite a few questions I’d like to answer.

There’s one I’m particularly curious about.

Suppose I’ve just cheated you. You’ve lost everything we managed to collect together. You know perfectly well I did it on purpose.

We’re about to meet again.

How many times will I have to play fair before you trust me again?

## Further reading

- [Prisoner’s Dilemma — Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/prisoner-dilemma/) covers the classic and iterated prisoner’s dilemma, strategies and computer tournaments.
- Robert Axelrod, _The Evolution of Cooperation_ (1984), explores how cooperation can emerge among people acting in their own interests.
