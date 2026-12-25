---
title: "Deep Learning Needs Market Structure"
date: 2026-12-25 16:50:00
categories:
  - Deep Learning
tags:
  - Machine Learning
  - China Markets
  - Quantitative Research
description: "Why a trading model should learn from market structure — liquidity, volatility, and regime — instead of treating prices as a generic time series."
---

A neural network does not know what a stock is. Feed it a window of prices and it will happily learn patterns that have nothing to do with how returns are actually generated: calendar artifacts, stale quotes, the mechanical bounce between bid and ask. The model is not wrong to do this. It is doing exactly what we asked. The problem is what we asked.

This is the starting point for how we think about deep learning at China Vision: the architecture matters less than the structure we impose on the problem. Markets are not generic time series. They have cross-sections, liquidity tiers, trading halts, price limits, and regimes that change the meaning of the same signal. A model that ignores that structure has to rediscover it from data, and financial data is rarely generous enough to let it.

## What the evidence actually says

The best-known large-scale comparison remains Gu, Kelly, and Xiu's study of machine learning for empirical asset pricing. Their headline result is often quoted — trees and neural networks beat linear benchmarks — but the more useful finding is *why*: the gains come from nonlinear interactions among predictors, and the dominant signals across methods are variations on momentum, liquidity, and volatility ([Gu, Kelly & Xiu, NBER WP 25398](https://www.nber.org/papers/w25398.pdf)).

Read that carefully and it is not an argument for bigger networks. It is an argument that the interaction structure matters: a momentum signal means something different in a liquid, low-volatility name than in an illiquid, high-volatility one. If we know that in advance, we should build it into the features and the validation design, not hope a deeper network finds it in a sample where the relevant regime may appear only a handful of times.

## Three structural choices that matter more than depth

**First, predict cross-sectionally, not just temporally.** Most equity strategies do not need to forecast the market level; they need to rank stocks against each other on a given day. Training and evaluating on cross-sectional rank — with features standardized within each date — removes a large common component that otherwise dominates the loss function and teaches the model to be a mediocre market timer instead of a stock selector.

**Second, make liquidity and tradability first-class inputs.** In A-shares especially, a signal you cannot trade is not a signal. Price limits, suspensions, and thin turnover mean the backtest must know what was actually executable. Including liquidity variables as features helps the model, but the harder discipline is in evaluation: measure performance after realistic constraints, or the model will concentrate its bets exactly where the paper returns are least collectible.

**Third, validate across regimes, not just across time.** A single train-test split tells you how the model did in one particular market. Walk-forward evaluation with attention to *which* periods drive the result — trending versus range-bound, high versus low volatility, broad rallies versus narrow leadership — tells you whether you have a strategy or a souvenir of one regime. When performance comes from a single episode, depth will not save it.

## The benchmark is part of the structure

For a China equity strategy, the CSI 300 is the natural yardstick: 300 of the largest and most liquid securities across the Shanghai and Shenzhen exchanges, free-float market-cap weighted ([CSI 300 Index Methodology](https://pdfs.indexmethodhub.com/csi/000300/CSI-300-Index-Methodology_v2023.09_en.pdf)). But a benchmark is not just a number to beat. It defines the opportunity set, the factor exposures you are implicitly short or long, and the drawdowns your investors will compare you against. A model that beats the index by quietly loading on small-cap illiquidity has not learned alpha; it has learned a different benchmark.

That is why our daily trading tracker compares live accounts against the CSI 300 on more than return: drawdown, win rate, profit-loss ratio, and Sharpe ratio all describe different ways a track record can be good or fragile. Return alone is the easiest number to flatter.

## A practical rule

Before adding a layer, add a constraint you believe in: cross-sectional standardization, liquidity-aware evaluation, regime-aware validation, an honest benchmark. Deep learning earns its place in trading when it models interactions that simpler methods miss — not when it memorizes a market that no longer exists.

*This article is for research and education only and is not investment advice.*
