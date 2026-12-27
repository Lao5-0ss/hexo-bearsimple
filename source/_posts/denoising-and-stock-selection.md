---
title: What Counts as Denoising in Stock Selection?
tags:
  - China Markets
  - Quantitative Research
  - Validation
categories:
  - Deep Learning
description: >-
  A review of an A-share experiment shows how much a single trading day can
  matter, both to a ranking statistic and to the definition of a return.
date: 2026-12-27 15:01:48
---


In an A-share experiment we revisited, one stock had two different dates for the end of the same holding period. The return we asked the model to predict ended just before China’s National Day holiday. The backtest drew its reference price from the first trading day after the break.

We found the discrepancy while looking into a different question. If a model ranks stocks more accurately, how can we tell whether it has learned to filter out noise?

## What would count as evidence?

Consider a seismic wave travelling along the seabed. Sensors at different points on a fibre-optic cable may record the same wave a fraction of a second apart. For a known earthquake, one way to assess a denoising method is to count how many sensors yield a discernible arrival time. A smoother trace could make a weak arrival easier to see. It could also erase it.

A sudden jump in a share price might reflect a recording error, or it might be the market’s first response to new information. Smoothing the jump would make the series look quieter in either case. We can check a stock ranking against subsequent returns. We have no equivalent record of what the price would have been in the absence of noise.

## How much did one day matter?

For each archived model, we compared two sets of rankings on the same observations. We changed one condition at evaluation time and kept the trained parameters fixed. For each model on each sampled date, we measured the Spearman correlation between stock scores and subsequent returns. This statistic, often called Rank IC, measures agreement between two rankings. It says little on its own about what a portfolio would have earned.

The original rankings had a higher average Rank IC when we gave each model and date equal weight. Yet just over half the models did better under the alternative. The original setting helped fewer models, but the gains for those models were larger on average.

The first date in the sample had the fewest stocks and an unusually large gap in favour of the original rankings. When we left it out, the average gap fell to less than a third of its original size. We chose to make that comparison after seeing the results. The full sample remains the starting point, and the second calculation tells us how sensitive the estimate was to one day.

## Which return did we measure?

The two stages of the study counted forward through different sets of observations. One table omitted a single row. That was enough to move the reference date across the holiday. Only one of the two returns could reflect the market’s reaction to news over the break.

Across the full test sample, the backtest’s reference date fell later than the end of the target return period in roughly 14% of cases. That figure covers all observations, including stocks the strategy never selected. It does not tell us how often an actual trade would have closed late.

We also found that information available only after the decision point had influenced which stocks entered the comparison. That choice also affected the values assigned to other stocks on the same day. This look-ahead bias limits the interpretation of the results. We can describe how the archived models behaved on those data, but we cannot infer how well they would have ranked stocks in real time.

## Two questions remain

Would the ranking advantage survive a fair comparison? Changing a trained model at evaluation time can expose it to inputs it has never seen. To judge the alternatives, we would need to align the return periods, use only information available at each decision, train each version from scratch and compare them on a fresh period.

The evidence for denoising is weaker still. A model that ignores every price change would be perfectly robust to bad quotes. It would also miss every genuine surprise.

Consider two price jumps of the same size. One comes from a recording error, the other from an unexpected earnings announcement. We would want the ranking to hold steady through the first and remain sensitive to the second.
