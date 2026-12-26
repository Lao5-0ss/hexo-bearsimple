---
title: "A Small Tool for Tracking China ETF Flows"
date: 2026-12-26 15:05:00
categories: [Projects]
tags: [ETF, China Markets, Market Data]
description: "A small hobby project that tracks flows, turnover and large-order imbalance across core Shanghai and Shenzhen ETFs."
---

We built a small hobby project: the [China ETF Flow Monitor](https://etf-tracker-gilt.vercel.app/index.html). It watches a basket of core Shanghai and Shenzhen ETFs and tries to answer a simple question in one page: where is ETF money going, and how active is trading today?

## What it shows

The core basket holds 20 ETFs, selected from the FY2025 holdings reported for Central Huijin Investment and Central Huijin Asset Management in Wind data. Six additional ETFs (CSI A500 and STAR 50) bring the analysis scope to 26 funds, with 7 more kept for comparison. The indices covered include the CSI 300, SSE 50, CSI 500, CSI 1000, ChiNext and STAR 50, among others.

For each session the monitor reports:

- **Estimated net creations** — the change in units outstanding, valued at ETF prices, as a rough read on primary-market inflow or outflow.
- **Basket return** — a market-value-weighted return for the core basket.
- **Turnover and volume**, so activity can be judged against its own history.
- **Large-order imbalance** — secondary-market large and extra-large order buying versus selling, kept separate from creation and redemption activity.

Two charts anchor the page. An intraday composite rebases the previous close to 1,000 and plots the weighted basket against its VWAP line with one-minute volume bars; intraday quotes refresh every 20 seconds when auto-refresh is on. A one-year daily composite uses adjusted prices with MA5, MA10, MA20 and MA60. Below them, a fund table can be sorted by estimated net creations, turnover multiple, net buying, market value or Central Huijin's reported FY2025 holdings, and a watchlist export produces a Tongdaxin-format ticker list.

## Honest limitations

This is a research toy, not an official benchmark. The composite applies current weights to history, so past values may differ from any portfolio actually held at the time. Units outstanding are published after the close, so creation estimates compare against a stated reference date and may span several sessions. A change in units cannot identify who traded, and in-kind creation or redemption can involve existing holdings. Large-order imbalance is an estimate from secondary-market trades, not a record of primary-market flow. Quotes come from Tencent, Eastmoney, Sina Finance and other providers and may be delayed or incomplete; check dates and coverage before comparing figures.

## Why build it

ETF unit changes are one of the few public, daily windows into institutional-scale allocation in China. Watching them next to turnover and large-order imbalance — rather than price alone — makes it easier to tell a quiet drift from a deliberate rotation. That is the whole idea: one page, honest labels, no black box.

Try it here: [China ETF Flow Monitor](https://etf-tracker-gilt.vercel.app/index.html).

*This post describes a research tool. It is not investment advice.*
