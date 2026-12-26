---
title: "Notes on Volatility Targeting"
date: 2026-12-27 00:01:00
categories:
  - Risk Management
tags:
  - Volatility Targeting
  - Position Sizing
  - Portfolio Construction
description: "A plain description of volatility targeting: the rule, the evidence from volatility-managed portfolios, and the implementation conditions that determine whether it helps."
---

Volatility targeting is a position-sizing rule. Exposure to a risky portfolio is set in inverse proportion to a forecast of its volatility, so that the product of exposure and forecast volatility stays near a chosen target. If the target is 15% annualised and the forecast is 30%, exposure is roughly one half. If the forecast falls to 10%, exposure rises to roughly one and a half, which requires leverage or a reduction in cash holdings. The rule says nothing about which assets to hold. It only scales a portfolio that has already been chosen.

Two variants are common. The first scales by inverse volatility, as above. The second scales by inverse variance, so exposure falls with the square of forecast volatility. Inverse-variance scaling cuts exposure much more aggressively in turbulent periods and raises it much more in calm periods. The choice between them is not cosmetic: it determines how much leverage the rule demands in quiet markets and how quickly it de-risks when volatility rises.

## What the evidence shows

The most cited study is Moreira and Muir (2017), "Volatility-Managed Portfolios", published in the *Journal of Finance* ([doi:10.1111/jofi.12513](https://doi.org/10.1111/jofi.12513); [author copy](https://amoreira2.github.io/alan-moreira.github.io/VolPortfolios_published.pdf)). They scale monthly returns on several portfolios — the equity market, value, momentum, profitability, return on equity, investment and betting-against-beta factors, and the currency carry trade — by the inverse of the previous month's realised variance. The managed versions produce large alphas relative to the original portfolios, higher Sharpe ratios, and utility gains for mean-variance investors. For the market portfolio specifically, they report an annualised alpha of about 4.9% and roughly a 25% increase in the buy-and-hold Sharpe ratio.

Their interpretation is narrow and worth stating precisely. Volatility timing helps in their sample because changes in volatility are not offset by proportional changes in expected returns. Periods of high volatility do not, on average, pay proportionally more per unit of risk. If expected returns rose in step with variance, scaling exposure down in volatile periods would give up return in proportion to the risk avoided, and the Sharpe ratio would not improve. The result therefore depends on an empirical property of the return series, not on a general principle that less risk is better.

## Implementation conditions

Several conditions decide whether the rule behaves in practice as it does in a monthly backtest.

**The volatility forecast.** Moreira and Muir use the previous month's realised variance computed from daily returns. Other implementations use exponentially weighted estimates, GARCH-type models, or implied volatility where options exist. Forecasts differ most exactly when it matters, at the start of a volatility spike, because backward-looking estimates react with a lag. A rule that reacts slowly holds full exposure through the first part of a drawdown; a rule that reacts quickly trades more and is more exposed to noise in the estimate.

**Leverage and its cost.** In calm periods the rule asks for exposure above one. Where leverage is unavailable, expensive, or capped by mandate, the implemented portfolio is a truncated version of the tested one, and the truncation binds in precisely the periods where the backtest earns part of its improvement. Margin terms can also change during stress, which interacts with the rule in ways a return series does not capture.

**Turnover and transaction costs.** Exposure changes whenever the forecast changes. At monthly frequency this is moderate; at daily frequency with a short estimation window it can be substantial. Costs should be measured on the actual change in exposure, including the cost of trading the underlying portfolio, not assumed away.

**Interaction with the underlying strategy.** Scaling a momentum portfolio by its own volatility is not the same operation as scaling a market index. Factor portfolios can have volatility spikes that coincide with their worst returns, which is part of why volatility management helps there in the original study. For a strategy whose returns are already volatility-controlled at the position level, applying the rule again at the portfolio level may double-count the same adjustment.

## Limits

The evidence is strongest for diversified factor and market portfolios at monthly frequency over long samples. It does not follow that the same improvement appears for a single-stock portfolio, an intraday strategy, or a market where price limits and trading halts prevent exposure from being adjusted when volatility rises. In A-shares, for example, a position that cannot be sold on a limit-down day cannot be scaled down on schedule, so the realised exposure path differs from the intended one.

Volatility targeting also does not reduce the risk of a gap. It adjusts exposure based on measured volatility up to the present; a sudden jump in volatility and a large loss often arrive in the same period, before any rebalancing. What the rule mainly changes is the distribution of exposure across calm and turbulent periods, and with it the shape of drawdowns.

A reasonable way to evaluate the rule for a given strategy is to report, side by side, the unmanaged and managed versions at the same average volatility, with leverage caps and transaction costs applied, and to check how much of the difference comes from a small number of crisis periods. If the improvement depends entirely on one episode, it should be treated as a statement about that episode rather than about the rule in general.

*This note is for research purposes only and is not investment advice. Past performance does not guarantee future results.*
