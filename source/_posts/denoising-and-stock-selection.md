---
title: What Counts as Denoising in Stock Selection?
tags:
  - China Markets
  - Quantitative Research
  - Validation
categories:
  - Deep Learning
description: >-
  A study of earthquakes recorded by a subsea cable prompted us to revisit
  an A-share experiment. How can we tell whether a model has learned to
  ignore bad observations without losing genuine surprises?
date: 2026-12-27 15:01:48
---

A weak earthquake can leave a trace at hundreds of points along a single fibre-optic cable. A piece of news that changes the value of a company may first appear in the price of just one stock.

That difference came to mind as we read [Shi et al. (2025)](https://doi.org/10.1029/2024JB029728) on earthquake detection off the coast of Alaska, published in February 2025. Their study gave us a way to frame a question about an experiment we ran in the second half of 2025 in China’s A-share market. If a model learns to discount an unusual observation, how can we tell whether it has discarded an error or the first sign of something important?

## What the cable gives us

In Alaska’s Cook Inlet, researchers used a technique called distributed acoustic sensing to measure strain along a subsea fibre-optic cable. As a seismic wave travels past the cable, neighbouring sections record similar motion at slightly different times. Even if the wave is hard to see at one location, observations on either side can help establish when it arrived.

The researchers had a practical way to check whether denoising helped. For a given earthquake, at how many points along the cable could they identify the arrival of the shear wave, or S-wave? For smaller regional earthquakes, they reported about 2.7 times as many identifiable S-wave arrivals on average after processing.

## What carries over to equities?

The idea we wanted to test was whether a model could use the context of a price move to decide how much weight to give it when ranking stocks. If so, we would expect errors in the data to have less influence on the rankings while genuine surprises still registered.

There is a limit to what the analogy can tell us. On the cable, the direction and speed of a travelling wave constrain what we expect to see at the next sensor. In equities, two stocks can move together for months and then diverge for good reason. An earnings surprise may affect only one of them. In that case, the departure from the familiar pattern is precisely what a stock selector might want to preserve.

## What the rankings showed

We revisited a set of trained models and compared their rankings with and without the adjustment we thought might be filtering out noise. We kept the trained parameters fixed and used the same stocks in each comparison.

For each model on each sampled date, we measured the Spearman correlation between stock scores and subsequent returns. This measure, often called Rank IC, tells us how closely the two rankings agree.

The adjustment improved average Rank IC on 12 of the 22 sampled dates. The overall average, with each date and model weighted equally, also favoured the adjustment. Yet more than half the individual models did better without it. The gains in a minority of models were large enough to outweigh the losses elsewhere.

The first date in the sample had the fewest stocks and an unusually large gap in favour of the adjustment. Leaving it out reduced the average gap to less than a third of its original size. We chose this check after seeing the results, so we retain all 22 dates in the main comparison.

## One stock, two return periods

When we checked the returns behind the rankings, we found a stock for which the target return ended just before China’s National Day holiday. The backtest took its reference price from the first trading day after the break. One table had omitted a single observation. Only one of the two returns could reflect the market’s reaction to news over the holiday.

Across the full test sample, the backtest’s reference date fell later than the end of the target return period in roughly 14% of cases. That figure includes stocks the strategy never selected. It tells us little about how often a trade would actually have closed late.

We also found that information available only after the decision point had influenced which stocks entered the comparison. That choice affected the values assigned to other stocks on the same day. This look-ahead bias prevents us from treating the observed rankings as evidence of what we could have achieved in real time.

## What would change our view?

A fair test of stock selection would start by aligning the return periods and restricting the data to what was knowable at each decision. We would then train each alternative independently and compare them on a fresh period. Removing an adjustment from an already trained model can leave it facing inputs it has never encountered.

The study in Cook Inlet suggests a separate test for denoising. The researchers could ask whether a weak seismic arrival was still visible. What, in a stock ranking, should survive?

Consider two price jumps of the same size. One comes from a recording error, the other from an unexpected earnings announcement. We would want the ranking to hold steady through the first and remain sensitive to the second. A model that ignores both would look remarkably robust to bad quotes. It would also miss the news.
