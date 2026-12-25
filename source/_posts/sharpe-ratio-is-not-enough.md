---
title: "The Sharpe Ratio Is Not Enough"
date: 2026-12-25 16:55:00
categories:
  - Risk Management
tags:
  - Sharpe Ratio
  - Performance
  - Live Trading
description: "How to read a live trading track record beyond the Sharpe ratio: profit-loss ratio, win rate, drawdown, and the selection bias hiding in every reported number."
---

Every track record eventually gets compressed into one number, and that number is usually the Sharpe ratio. It is a useful compression. It is also an invitation to stop thinking.

The Sharpe ratio divides excess return by volatility. That makes it good at answering one question — how much return per unit of fluctuation — and silent on several others that decide whether a strategy is actually livable: How deep was the worst drawdown? How long did recovery take? Does the strategy win often and small, or rarely and large? And the most uncomfortable question of all: how many strategies were tried before this one was chosen?

## Four numbers that complete the picture

**Profit-loss ratio** compares the average gain on winning periods to the average loss on losing ones. A ratio above 1 means wins are bigger than losses. Combined with **win rate**, it describes the shape of the payoff. A strategy can win only 40% of the time and still make money if its average win is twice its average loss. Another can win 70% of the time and slowly bleed, because the occasional loss wipes out weeks of small gains. Neither profile is automatically better — but they feel completely different to live with, and they fail in different ways.

**Maximum drawdown** is the largest peak-to-trough decline. It is the number that determines whether capital — and conviction — survives. Two strategies with identical Sharpe ratios can have very different drawdowns if one earns its return smoothly and the other earns it between air pockets. The **maximum single-day drawdown** adds a related warning: how much can go wrong before you have a chance to react?

**Drawdown duration** is the quiet killer. A 15% drawdown recovered in a month is an anecdote. The same drawdown unresolved after a year changes position sizing, investor behavior, and the temptation to override the system at exactly the wrong moment.

## The selection problem

Even a complete set of statistics can mislead if the track record was selected from many candidates. Bailey and López de Prado's deflated Sharpe ratio formalizes this: the more strategies you test, the higher the best observed Sharpe ratio will be by chance alone, and non-normal returns widen the uncertainty further ([Bailey & López de Prado, 2014](https://davidhbailey.com/dhbpapers/deflated-sharpe.pdf)). A Sharpe ratio reported without knowing how many trials produced it is a number missing its denominator.

Live trading helps here. A real account, traded forward in time against a public benchmark like the CSI 300, cannot be re-run until it looks good. That is precisely why we publish a daily tracker: the numbers are what they are, on good days and bad ones, with the benchmark next to them for context.

## How we read our own tracker

When the live accounts fall less than the index in a down market, we ask what it cost: was drawdown actually smaller, or just slower? When the profit-loss ratio is above 1 while the win rate is below 50%, we know the strategy depends on letting winners run — and we watch whether that dependence is stable. When single-day drawdowns are much larger than the benchmark's, we treat that as a sizing and liquidity question, not a footnote.

No single ratio settles whether a strategy is good. The honest picture is a small set of numbers, tracked consistently, against a benchmark, in public, over time. The Sharpe ratio belongs in that set. It just should not be allowed to speak alone.

*This article is for research and education only and is not investment advice.*
