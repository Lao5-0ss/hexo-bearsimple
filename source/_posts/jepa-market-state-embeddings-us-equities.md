---
title: "Notes on JEPA Market-State Embeddings in U.S. Equities"
date: 2026-12-28 00:01:00
categories: [Deep Learning]
tags: [JEPA, Representation Learning, Market Regimes, U.S. Equities]
description: "A reading note on Mahns, Balestriero and Assran (ICML 2026), who train a JEPA on daily U.S. equity cross-sections and find that the learned market-state embedding tracks second-moment structure rather than market direction."
---

This note covers [Mahns, Balestriero and Assran, "Joint-Embedding Predictive Learning of Latent Market States in U.S. Equities"](https://proceedings.mlr.press/v306/mahns26a.html), published at ICML 2026 (PMLR 306:85699–85720). The paper is a representation learning study. It does not optimize for expected returns, and the authors state explicitly that they do not claim an implementable trading strategy. The question is narrower: given only daily equity cross-sections, what does a JEPA-style objective choose to encode?

## Setup

The data are daily aggregates for U.S. equities on NYSE, NASDAQ and NYSE American. The universe is 512 equities selected by average dollar volume computed on the training period only, with the selection frozen before validation and test data are observed. Between 480 and 512 names are active on a given day. Splits are temporal: training 2018–2022, validation 2023, test 2024–2025. Prices are split-adjusted but not dividend-adjusted, so returns are price returns. Each equity is described by 28 features covering returns and horizon structure, realized and EWMA volatility, OHLC candle geometry, volume and liquidity, and market-relative quantities, all computed from information available up to that day.

## Method

A daily cross-section is treated as an unordered set rather than a fixed-order panel, since equity ordering is arbitrary and names can be missing. A permutation-invariant tokenizer, built from Set Transformer components, compresses each day's cross-section into a fixed set of K = 24 learned "factor tokens" of dimension 128. Missing equities are handled through attention masks.

On top of the tokens, a temporal JEPA is trained over clips of L = 21 days. Masking is applied over the time-by-token grid, with masks that are contiguous in time and random over factor slots, plus full-day and full-slot masks. The predictor regresses masked token embeddings in latent space with an L1 loss against an exponential-moving-average target encoder; nothing is reconstructed in input space. Positional information encodes trading-day lag rather than sequence index, and a stride curriculum (strides 1, 3, 7, 21) extends the effective horizon from 20 to 420 trading days. The market-state embedding for a day is the mean-pooled representation over the factor tokens at the final timestep of the clip. The tokenizer, context encoder and predictor are trained jointly.

The design intent is stated plainly: masked prediction in latent space rewards structure that is shared and slowly varying across time and assets, and offers little incentive to represent weakly predictable directional shocks.

## What the embedding contains

The evaluations are probes and retrieval tests on the frozen embedding, not trading results. In k-nearest-neighbor retrieval (k = 20, excluding days within ±21 days to limit temporal leakage), neighbor-based estimates correlate strongly with structure descriptors — Spearman ρ = 0.78 for 21-day realized volatility and ρ = 0.68 for the first principal component's variance share — and weakly with market direction (ρ = 0.11 for market return). Linear probes decode contemporaneous geometry scalars from the embedding with held-out R² of 0.42 for mean pairwise correlation, 0.45 for PC1 share and 0.36 for effective rank.

Latent distances also track correlation-geometry distances beyond temporal proximity: with day pairs separated by at least 63 trading days, the Mantel correlation is ρ = 0.35, while a time-only embedding collapses to ρ = −0.10. A volatility-only baseline is stronger on this particular test (ρ = 0.44), which the authors treat as expected, since volatility explains much of correlation structure. Removing all eight explicit volatility input channels and retraining degrades the Mantel ρ from 0.35 to 0.32 rather than eliminating it, so the embedding is not only passing through its volatility inputs.

## Prediction, and where it fails

The forward-looking test asks whether the embedding adds information beyond simple geometry scalars when predicting whether a geometry metric will increase over the next 21 trading days, with non-overlapping windows and a purge buffer. The gain is concentrated in one place: diversification recovery, defined by increases in effective rank, improves by ΔAUC = +0.24 and ΔPR-AUC = +0.37. Against domain baselines including a HAR model, a Gaussian hidden Markov model and a handcrafted descriptor set, the clear gain is again recovery (ROC-AUC 0.690 to 0.800). For stress onset — rising mean correlation or PC1 share — the embedding adds little, and it hurts generic large-magnitude transition detection. The authors' reading is that recovery is gradual and partly predictable, while stress onsets are abrupt surprises, and the objective is biased toward the former.

Two further results are descriptive rather than predictive. Day-to-day embedding displacement is elevated on crash days and VIX-spike days but not on scheduled FOMC or CPI release days; as a standalone stress indicator it matches the strongest standard risk measures, but added to a full risk bundle its gain is small and the confidence interval covers zero. Separately, latent regimes obtained by clustering the embedding align with news-topic composition from GDELT data, despite no text supervision during training, and the alignment persists at large temporal exclusion windows and in the held-out period. The effect sizes are small in absolute terms.

An ablation against a masked autoencoder with identical architecture shows the JEPA objective outperforming reconstruction on all six structure descriptors, with the largest gaps on PC1 share and effective rank, while both objectives remain weak on direction.

## Limitations

The universe is limited to highly liquid U.S. equities from 2018 to 2025; the top-ADV filter excludes less liquid names, and generalization to other markets or eras is left open. The evaluation relies mainly on linear and logistic probes, so some recoverable structure may be understated. The embedding is complementary to handcrafted descriptors rather than uniformly better: volatility alone explains a large share of what it encodes, and its incremental value is clearest in the recovery task. Nothing in the paper supports using the embedding as a return signal; direction is precisely what it discards.

## Relevance to our work

For research on A-shares, the transferable part is the evaluation discipline as much as the architecture: temporal exclusion in retrieval, purged splits, a volatility-only baseline, and a channel-removal retrain to check that the representation is not a passthrough. The asymmetry between recovery and stress onset is also a useful prior when designing regime features — a representation trained to predict masked latent states should be expected to describe slow geometry, and asking it to flag abrupt onsets is asking for the part of the distribution the objective was designed to ignore.

*This note is for research purposes only and is not investment advice.*
