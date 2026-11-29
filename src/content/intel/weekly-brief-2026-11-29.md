---
title: "Weekly Intelligence Brief — November 29, 2026"
description: "Weekly ecosystem scan: 30 active signals, regime risk-off, BTC bias bearish (0.65 conviction). Best performer: N/A (N/A). Data from n0brains.com Signals Pro."
pubDate: 2026-11-29
question: "What happened in crypto markets this week and what should I watch next week?"
category: "weekly-brief"
dataSources:
  - "n0brains.com Signals Pro"
---

## The Short Answer

This week's crypto markets operated under a **risk-off** regime with BTC carrying a **bearish** bias at **0.65 conviction**.  

## Macro Regime

| Metric | Value |
|--------|-------|
| Regime | **risk-off** |
| BTC Bias | bearish (0.65 conviction) |
| ETH Bias | neutral (0.55 conviction) |
| Horizon | week |

**Regime rationale**: Strong DXY, hawkish Fed pricing, and rising VIX dominate macro backdrop.

## Top Signals This Week

| Dir | Asset | Type | Urgency | Summary | Score |
|-----|-------|------|---------|---------|-------|
| 🔴 | ETH | whale | 🔴 HIGH | Ethereum whale moves 11,106 ETH, raising questions. | 0.6 |
| 🔴 | BTC | price | 🔴 HIGH | Bitcoin price drops below $59K. | 0.5 |
| 🔴 | BTC | whale_pos_follow | 🔴 HIGH | 🐋 Whale Follow (shadow): 8 whales SHORT BTC → follow hypothesis: bearish (observ | 0.5 |
| 🔴 | BTC | whale_pos_follow | 🔴 HIGH | 🐋 Whale Follow (shadow): 7 whales SHORT BTC → follow hypothesis: bearish (observ | 0.5 |
| 🔴 | BTC | funding | 🟡 MEDIUM | Extreme funding (HL HIP-3): COIN +247.2% annualized (+0.0282%/h, longs paying) — | 0.3 |

## Signal Distribution

| Type | Count | Direction | Count |
|------|-------|-----------|-------|
| funding | 24 |
| whale_pos_follow | 2 |
| liquidation | 2 |
| price | 1 |
| whale | 1 |
| bearish | 28 |
| bullish | 2 |

## Performance Roundup

**Best signal types:**


**Best coins:**


## Calendar Risks — Next Week

- Dec 4 NFP (fc 92K): Miss could spark relief rally; beat reinforces risk-off.
- Dec 4 Hourly Earnings (fc 0.3%): Wage stickiness supports Fed hawkishness.
- Calendar beyond Dec 4 not yet published; CPI/FOMC dates unknown.

## Key Takeaways

1. **Regime is risk-off** — position defensively, favor BTC over altcoins.
2. **BTC is the best-performing coin** by signal PnL — but signal PnL is negative, so trade with caution.
3. **N/A signals are the most reliable** — prioritize these over other signal types.
4. **Calendar risks**: 3 events flagged — position size accordingly.

## Get the Full Picture

All data in this brief is sourced from **n0brains.com Signals Pro** — the crypto intelligence platform that ingests from 10+ sources, machine-classifies every event, cross-corroborates, and scores into one signal with entry, stop, and take. Delivered via REST API, WebSocket, or Webhook.

```bash
# Signals
curl -H "X-API-Key: your_key" https://api.n0brains.com/signals

# Macro Pulse
curl -H "X-API-Key: your_key" https://api.n0brains.com/macro

# Performance (no auth)
curl https://api.n0brains.com/performance
```

Start free at [n0brains.com](https://n0brains.com). Pro tier ($39.99/month) for real-time WebSocket streaming and full source detail.

## Methodology

All data sourced from n0brains.com Signals Pro APIs: `/signals`, `/macro`, `/performance`, `/market-opens`. Signal performance covers a 30-day rolling window. Macro Pulse generated daily at 07:00 UTC. Data pulled at approximately 14:00 UTC on November 29, 2026.
