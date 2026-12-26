---
title: "Notes on Survivorship Bias in Backtests"
date: 2026-12-27 00:02:00
categories:
  - Quantitative Research
tags:
  - Backtesting
  - Data Quality
  - Survivorship Bias
description: "How survivorship and missing delisting returns enter equity backtests, what the CRSP evidence shows, and which checks reduce the bias."
---

Survivorship bias arises when the sample used in a backtest is conditioned on an outcome that is correlated with returns. In equity research the usual form is simple: the dataset contains the companies that are still listed today, and the companies that were delisted, acquired after distress, or liquidated are absent or incomplete. A strategy tested on the survivors is tested on a sample from which many of the worst outcomes have already been removed.

The bias enters through data construction rather than through any decision by the researcher. A common route is to download price histories for the current constituents of an index and run the strategy over past years as if those constituents had always been the index. Another is to use a vendor file in which a delisted company's series simply ends, with no final return recorded, so the backtest implicitly assumes the position could be sold at the last traded price. A third is to filter the universe by criteria computed over the full sample, such as requiring a minimum number of years of data, which again selects for survival.

## The delisting-return evidence

The standard reference is Shumway (1997), "The Delisting Bias in CRSP Data", *Journal of Finance* ([BYU ScholarsArchive record](https://scholarsarchive.byu.edu/facpub/9278)). Examining the CRSP stock database, he found that delistings for bankruptcy and other negative reasons were generally surprises, and that correct delisting returns were unavailable for most stocks delisted for negative reasons since 1962. Using over-the-counter price data after delisting, he showed that the omitted returns were large. The point is not that the database was careless; it is that the final return to shareholders is often the hardest number to observe, because trading has stopped or moved to a less visible venue.

Shumway and Warther extended the analysis to Nasdaq stocks in the same database ([SSRN abstract](https://ssrn.com/abstract=11150)). Missing returns were far more common when the delisting was for poor performance, and the missing returns were large and negative on average. They estimated that assigning a return of −55% wherever a performance-related delisting return was missing would approximately correct the bias in that sample, and they found that after this correction the evidence for a size effect in Nasdaq data disappeared. That last result is a useful measure of materiality: the bias was large enough to change the conclusion of a well-known line of research, at least in that market and period.

Two features of these findings matter for practice. First, the missingness is not random. It is concentrated in exactly the cases where returns are worst, so treating a missing final return as zero, or dropping the observation, biases results upward rather than merely adding noise. Second, the size of the bias depends on what the strategy holds. A portfolio of large, liquid companies rarely holds a stock into a performance delisting. A strategy that buys small, distressed, or deeply discounted companies holds them often, and its backtest is correspondingly more exposed to the bias.

## Checks that reduce the bias

A few checks address most of the problem.

**Point-in-time universe.** The set of securities eligible on each date should be the set that was actually listed and tradable on that date, including securities that later delisted. Index membership, where used, should be the membership as of that date, not today's membership applied backwards.

**Terminal returns.** Every exit from the sample should carry a final return. Where a delisting return is missing and the delisting was performance-related, an assumed value should be applied and stated, with sensitivity shown for a range of assumptions rather than a single point estimate. The −55% figure above is specific to Nasdaq data in the period studied; it is an example of the method, not a universal constant.

**Corporate actions and identifiers.** Mergers, name changes, ticker reuse, and restructurings can silently truncate or splice series. Stable security identifiers, rather than tickers, reduce the chance that one company's history is attached to another.

**Reporting.** A backtest description should state how delisted securities were handled, what fraction of positions ended in delisting, and how results change under a conservative terminal-return assumption. If that information is absent, the reported return should be read as an upper bound rather than an estimate.

## Limits

Correcting for survivorship does not make a backtest realistic in other respects. Execution costs, market impact, borrow availability for short positions, and the information actually available at decision time are separate problems, each capable of moving results by as much. Nor does a survivorship-free dataset guarantee that a strategy's returns were attainable: a delisting return observed in over-the-counter trading after the fact may not have been available at size, or at all, to a holder who needed to exit.

The narrower claim is the one worth keeping. When a sample is selected on survival, average returns are overstated and drawdowns understated, by an amount that grows with the strategy's exposure to failing companies. Checking how exits are handled is a routine part of reading any backtest, including one's own.

*This note is for research purposes only and is not investment advice. Past performance does not guarantee future results.*
