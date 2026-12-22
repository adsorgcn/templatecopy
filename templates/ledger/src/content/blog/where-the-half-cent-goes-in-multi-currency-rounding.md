---
title: Where the half-cent goes in multi-currency split rounding
description: A practical guide to integer minor units, banker's half-even rounding and remainder allocation when splitting VAT and marketplace commissions.
date: 2026-10-14
author: henrik-lindqvist
tags:
  - Multi-Currency
  - FX & Tax
  - Arithmetic
cover: fx-bridge
featured: false
---

Suppose a European buyer pays `€100.01` (`10,001` euro cents) on a B2B marketplace with a `19%` VAT reserve and a `0.25%` platform fee. In exact real numbers:

- `19%` of `10,001` cents = `1,900.19` cents
- `0.25%` of `10,001` cents = `25.0025` cents
- Remainder for the merchant = `8,075.8075` cents

No bank rail settles `0.8075` of a euro cent. Yet if three separate microservices round their own numbers independently using IEEE-754 floating-point math, sooner or later the sum of rounded parts equals `10,000` or `10,002` cents—leaving a one-cent hole in your trial balance.

## Step 1: Ban floats at the API perimeter

Every currency has an ISO-4217 minor-unit exponent: `2` for `USD`, `EUR` and `GBP`; `0` for `JPY` and `KRW`; `3` for `KWD` and `BHD`. Storing all ledger legs as 64-bit signed integers in minor units eliminates binary representation noise (`0.1 + 0.2 !== 0.3`) before any business logic runs.

## Step 2: Banker's rounding (`half-even`) removes upward bias

Standard schoolbook rounding (`half-up`) rounds every `.5` upward. Across tens of millions of metered micro-events, `half-up` introduces a measurable systematic drift in favor of whichever account is rounded first. **Half-even rounding** rounds exact `.5` ties to the nearest *even* integer, keeping cumulative statistical bias at zero over large volumes.

## Step 3: Remainder-by-subtraction guarantees `Δ == 0`

Even with unbiased rounding on individual legs, a split must satisfy a hard conservation law:

```txt
tax_minor      = round_half_even(gross_minor * tax_bps, 10_000)
fee_minor      = round_half_even(gross_minor * fee_bps, 10_000)
merchant_minor = gross_minor - tax_minor - fee_minor
```

By deriving the residual payout leg through integer subtraction—and verifying `merchant_minor >= 0`—the split sums to `gross_minor` by construction on every single transaction, and proportional refunds invert the exact same integer shares without losing a penny.
