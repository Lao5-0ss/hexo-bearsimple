---
title: "Price Limits and T+1: The Rules Inside Every A-Share Backtest"
date: 2026-12-26 00:02:00
categories:
  - China Markets
tags:
  - A-Shares
  - Market Structure
  - Backtesting
description: "Daily price limits and the T+1 turnaround rule are not footnotes in A-share research; they decide what a backtest is allowed to assume."
---

A backtest is a set of assumptions wearing an equity curve. In A-shares, two of the most consequential assumptions are not about the signal at all. They are about the rules of the market itself: daily price limits, which bound how far a price can move in one session, and the T+1 turnaround rule, which prevents shares bought today from being sold today. A simulation that ignores either one is not slightly optimistic. It is trading in a market that does not exist.

## What the rules say

On the Shenzhen Stock Exchange, the daily price limit is computed from the previous closing price: the up and down limits equal the previous close multiplied by one plus or minus the applicable ratio. That ratio is 10% for Main Board stocks and 20% for ChiNext stocks, with special cases such as no price limit during the first five trading days after an IPO listing ([Shenzhen Stock Exchange, Trading Overview](https://www.szse.cn/English/services/trading/tradOverview/index.html)). Shanghai's Main Board and STAR Market follow the same broad pattern of a tighter Main Board band and a wider STAR band, and both exchanges have revised details over time — in 2026, for example, the Shanghai exchange moved to raise the Main Board risk-warning stock limit from 5% to 10% and to extend after-hours fixed-price trading beyond the STAR Market ([Shanghai Stock Exchange](https://english.sse.com.cn/news//newsrelease/c/c_20260413_10815006.shtml)). The lesson for researchers is not any single number. It is that the limit ratio is a function of board, stock status, and date, and a backtest spanning years must apply the rule that was in force on each day, not the rule in force today.

The T+1 rule is simpler to state and easier to forget in code. Shares purchased on a trading day become sellable on the next trading day. Existing holdings can be sold and repurchased the same day, but the newly bought shares cannot be sold again until the following session. Every purchase is therefore, at minimum, an overnight position, exposed to the next open and to whatever news arrives while the market is closed.

## How price limits corrupt naive simulations

Consider a stock that closes at its limit-down price with a large sell queue. A naive backtest that assumes execution at the close records a sale that, in reality, may never have filled. The same problem appears on the buy side at limit-up: the strategy "buys" momentum at a price where the queue was almost entirely buyers. In both cases the simulation harvests returns from trades the market would not have granted.

The distortion is not random noise; it is systematically favorable. Limit-up closes are exactly the days a momentum strategy wants to own, and limit-down closes are exactly the days a risk model wants to exit. Assuming fills on those days overstates returns and understates drawdowns at the same time, which is the most dangerous combination a backtest can produce.

A defensible simulation treats a limit-locked close as untradable in the direction of the lock: no buys at a limit-up close, no sells at a limit-down close, unless intraday data shows the limit was actually broken and volume traded through. Where only daily data is available, the conservative convention — defer the trade to the next session and accept the gap — is closer to reality than the convenient one.

## How T+1 changes position accounting

T+1 breaks another quiet assumption: that a position is a single number. For execution purposes, a holding is two numbers — shares available to sell today, and shares bought today that are locked until tomorrow. A strategy that rebalances intraday, hedges after a fill, or runs a stop-loss on a same-day entry is assuming a freedom the rule does not grant. Stop-losses deserve special attention: a stop on a position opened today cannot execute today, so the true worst case for a new position includes the full overnight gap plus the next session's move, potentially to a limit-down close where exit may again be impossible.

This also changes how intraday signals should be evaluated. A signal computed at 14:30 that predicts the close is only actionable for selling existing holdings or for buying with overnight intent. Research that scores such signals as if round trips were possible measures a strategy nobody can run.

## Building the rules into the research stack

Three engineering habits prevent most of these errors. First, keep a rule table keyed by board, status, and effective date, and have the simulator read limits from it rather than hard-coding percentages. Second, model sellable inventory explicitly: every fill creates a lot with a release date, and orders can only draw on released lots. Third, flag limit-locked days in the dataset itself, so that performance attribution can show how much of a strategy's return came from days when trading was actually possible.

None of this makes A-share research harder in a way that should discourage it. The rules are known, stable in structure, and shared by every participant. A model that respects them competes on signal quality. A model that ignores them competes on a fiction, and the market collects the difference at the first limit-down morning.

*This article is for research education only and is not investment advice. Trading rules change; verify current exchange rules before acting on them.*
