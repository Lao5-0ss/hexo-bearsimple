---
title: "Notes on Market-Conditioned JEPA for A-Shares"
date: 2026-12-28 00:02:00
categories: [Deep Learning]
tags: [JEPA, Representation Learning, China Markets, A-Shares]
description: "A reading note on Wang et al., Market-Conditioned JEPA (arXiv:2611.13572), which conditions per-asset self-supervised prediction on a leave-one-out market factor during training and evaluates on 11 years of minute-level A-share data."
---

This note covers [Wang, Liu, Li, Luo, Li and Liu, "Market-Conditioned JEPA: Learning from Unpredictable Market Shocks"](https://arxiv.org/abs/2611.13572), submitted to arXiv on 10 November 2026 (arXiv:2611.13572). It is a preprint and, as far as the arXiv record shows, has not been through peer review. The results below are the authors' reported results, read from the paper's abstract and record; we have not reproduced the experiments.

## The problem as stated

Much of the variation in an individual stock's time series is driven by market-wide shocks. From the asset's own history, those shocks are not predictable. Per-asset self-supervised learning — training an encoder to predict a stock's own future representation from its own past — therefore treats a large share of the target variation as irreducible noise. The representation is asked to explain something that, by construction, its input does not contain.

The authors formalize this under a latent factor model. Their claim is that if prediction is conditioned on the realized market factor, then the asset's market exposure becomes necessary for optimal prediction: to use the condition correctly, the model has to know how strongly this asset loads on the market. Conditioning also reduces the noise against which the asset-specific component is learned, because the market-driven part of the future is supplied rather than left in the residual.

## Method

Market-Conditioned JEPA (MC-JEPA) is a joint-embedding predictive architecture for financial time series, modified in one place. During training, for each asset, a leave-one-out market condition is constructed from the future target embeddings of the other assets. The asset itself is excluded from its own condition, which matters: including it would let the target leak into the input through the condition. The condition is incorporated through factor loadings derived from the asset's own representation, so the pathway by which market information enters is multiplicative in the asset's estimated exposure, in line with the factor model that motivates the method.

Two properties of this design are worth keeping separate. The condition is a training-time device built from future embeddings of other assets; it is not information available at prediction time for a single asset in isolation, and the paper's framing does not present it as such. What is supposed to remain after training is an encoder whose representation has been forced to organize itself around market exposure and the asset-specific component, because that organization was required to minimize the training loss.

## Reported results

The evaluation uses 11 years of minute-level Chinese A-share data. MC-JEPA is compared against per-asset JEPA across nine targets spanning returns, market exposure, risk and liquidity. The authors report improvement on all nine, with the strongest and most statistically significant gains in exposure, risk and liquidity rather than returns. They report the best RankIC on all liquidity targets and on return horizons from two hours to five days, against time-series foundation models and self-supervised baselines, and the best portfolio performance in a historical backtest.

Three supporting checks are described. First, ablations indicate that the return and exposure gains require the condition to be aligned with the realized market movement, which is the control one would want: a shuffled or misaligned condition should not produce the same gain if the mechanism is what the authors say it is. Second, after restoring the volatility scale removed by normalization, the predictor's factor loadings rank stocks by market beta nearly as well as a supervised probe, without labels. That is a direct test of the central claim, since the loadings are where exposure is supposed to live. Third, a synthetic factor-model study with known parameters shows that conditioning improves recovery of both market exposure and the asset-specific component, which addresses identifiability in a setting where ground truth exists.

## Limitations and open questions

The evidence available to us is the abstract; effect sizes, split design, universe construction and transaction-cost assumptions in the backtest are not visible at that level, and the historical portfolio result should be read with the usual caution until those details are examined. A-share minute-level data over 11 years span several distinct regulatory and microstructure regimes, including changes in price-limit and trading rules; whether the gains are stable across subperiods is a question the abstract does not answer. The leave-one-out construction also deserves scrutiny at scale: the condition is an aggregate of other assets' future embeddings, and its statistical properties depend on universe size and composition, which in A-shares changes with listings, suspensions and index membership.

There is also a scope question. The strongest reported gains are in exposure, risk and liquidity. That pattern is consistent with the theory — conditioning mainly teaches the model what the market component is — and it suggests the method's value is in representation quality for risk and exposure estimation, with return prediction a secondary and weaker beneficiary. Reading the return-horizon RankIC results as evidence of a tradable signal would go beyond what the abstract supports, particularly without cost and capacity analysis.

## Relevance to our work

The design addresses a real defect in per-asset self-supervised learning on A-shares, where common shocks are large relative to idiosyncratic variation and where price limits can truncate the asset's own observed response. Making exposure a necessary part of optimal prediction, rather than a quantity to be probed afterward, is a clean idea, and the beta-ranking check is the right kind of evidence for it. Before building on it, we would want the full text's split protocol, the treatment of suspended and limit-locked stocks in the minute-level data, and subperiod stability. Those details decide whether the method is a representation improvement we can reuse or a result tied to a particular sample.

*This note is for research purposes only and is not investment advice.*
