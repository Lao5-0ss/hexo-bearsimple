---
title: "Your Cross-Validation Is Leaking: Purging, Embargoes, and Honest Backtests"
date: 2026-12-26 00:01:00
categories:
  - Quantitative Research
tags:
  - Backtesting
  - Machine Learning
  - Validation
description: "Why ordinary cross-validation flatters financial models, and how purging, embargoes, and trial accounting make a backtest mean something."
---

Most disappointing live results were not betrayed by the market. They were flattered in research. The model did not suddenly get worse when real money arrived; the estimate of its skill was wrong from the start, because the validation design quietly let the future leak into training.

This is easy to do and hard to notice. A standard k-fold split treats rows as independent draws. Financial rows are not independent draws. A sample dated Monday may carry a label built from prices through the following week, features computed from rolling windows that overlap the next sample's window, and a universe chosen with knowledge that only became available later. Shuffle those rows into folds and the training set contains fragments of the test period. The score that comes back is not an estimate of live performance. It is, in part, a memory test.

## Labels have a lifespan

The first fix is to stop thinking of a sample as a point in time. A supervised trading sample has at least two timestamps: when the prediction could have been made, and when the label finished being determined. A five-day forward return predicted at Monday's close is not fully known until the following Monday. If that sample sits in training while a test sample's label window overlaps it, information crosses the fold boundary even though the row dates look separate.

Purged cross-validation addresses exactly this. Before fitting, remove every training observation whose label interval overlaps any test observation's label interval. The purge is defined by the label horizon, not by a round number of rows, and for event-based labels with variable horizons it must be computed sample by sample. An embargo goes one step further: drop a short band of training observations immediately after the test block as well, because serial correlation in features and returns can carry information across a boundary that purging alone has already cleaned of literal overlap.

Neither device is magic. Purging removes a specific, checkable leak. An embargo is a judgment call about how much dependence remains, and it costs data. The honest approach is to state both choices in the research note, so a reader can see what was excluded and why, rather than reporting a single score whose provenance cannot be reconstructed.

## Time order is necessary, not sufficient

A simpler baseline is walk-forward evaluation: train on the past, test on the next block, roll forward. Libraries support this directly; scikit-learn's `TimeSeriesSplit`, for example, returns successive splits in which training always precedes testing, and its `gap` parameter excludes a chosen number of samples from the end of each training set before the test set begins ([scikit-learn documentation](https://scikit-learn.org/1.9/modules/generated/sklearn.model_selection.TimeSeriesSplit.html)). That gap is the same instinct as an embargo, expressed in rows.

Walk-forward has a weakness, though: it produces one path through history. A strategy can look robust because the single sequence of test blocks happened to suit it. Combinatorial designs answer by evaluating many train-test partitions instead of one, so the result is a distribution of out-of-sample outcomes rather than a point estimate. Bailey, Borwein, López de Prado, and Zhu formalized a related idea in their work on the probability of backtest overfitting, using combinatorially symmetric cross-validation to ask how often the configuration that wins in-sample falls below the median out of sample ([Bailey et al., "The Probability of Backtest Overfitting"](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=2326253)). The question is deliberately uncomfortable: it grades the selection process, not just the selected strategy.

## Count your trials

Leakage is only one of two ways research inflates itself. The other is selection. Every parameter variant, feature set, universe filter, and holding period you tried is a draw from a distribution of possible backtests. Reporting only the best draw, without saying how many draws there were, overstates the evidence in exactly the way reporting only winning coin flips would.

Practical trial accounting does not require heavy machinery. Keep a log: date, hypothesis, what changed, result. When a result is presented, present it next to the count of related trials and, where possible, the distribution of their outcomes rather than the maximum alone. If the winning configuration is a lonely spike surrounded by poor neighbors in parameter space, that shape is information. A genuine effect usually has a neighborhood; an artifact often has only a peak.

The same discipline applies to data choices that never feel like "parameters": the start date, the handling of suspended stocks, whether delisted names remain in the universe, how corporate actions are adjusted. Each is a fork in the research path. None is illegitimate. All of them belong in the record.

## A checklist we actually use

Before a backtest result is allowed to influence a decision, it should survive five questions. Are label intervals purged at every fold boundary, with an embargo whose length is stated? Is evaluation walk-forward or combinatorial, rather than shuffled? How many related trials were run, and where does this result sit in their distribution? Are costs, suspensions, and untradable names modeled as they would have appeared at the time, not as they appear in a cleaned database today? And finally: what would make us abandon this result — a pre-committed kill criterion, written before live trading starts, not invented after a drawdown?

None of this guarantees a strategy works. It guarantees something more basic: that when research says a model has skill, the statement was earned against data the model had not seen, selected by a process whose false-positive rate we have at least tried to measure. In a field where the sample is short, the signal is weak, and the temptation to keep searching until something shines is constant, that is most of what honesty can mean.

*This article is for research education only and is not investment advice. Backtested or simulated performance does not guarantee future results.*
