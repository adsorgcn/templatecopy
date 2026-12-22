---
company: Northloom
headline: Northloom reconciles 180,000 split wholesale payouts a month without a single negative balance
summary: Moving marketplace commissions, EU VAT reserves and 14-day return windows onto deterministic split rules eliminated vendor payout disputes.
industry: B2B wholesale marketplace
size: 145 employees
region: European Union & United Kingdom
wordmark: spaced
cover: journal-split
quote:
  text: Half-cent VAT remainders on multi-vendor baskets used to cost two engineers every Friday afternoon. Clearbook's integer split engine turned payout day into a non-event.
  name: Camille Vasseur
  role: Head of Payments Engineering, Northloom
stats:
  - value: 180k+
    label: Monthly split payouts reconciled
  - value: 99.4%
    label: Drop in vendor payout support tickets
  - value: 1.8 ms
    label: Median balance read latency at checkout
date: 2026-09-09
---

## The multi-vendor basket problem

Northloom connects independent European textile mills with boutique apparel studios. A single checkout basket routinely spans four mills across three VAT jurisdictions, each with different wholesale commission tiers and a fourteen-day fabric inspection window.

When buyers returned one bolt of cloth from a four-mill order, Northloom's legacy billing worker calculated proportional refunds using floating-point percentages. Over thousands of daily orders, rounding drift accumulated between gross acquirer settlements, VAT liabilities and mill payout queues.

## Deterministic minor-unit splits

Northloom adopted `POST /v1/splits` as the sole gateway between payment capture and vendor balances:

- Every line item posts in integer minor units (`EUR` cents or `GBP` pence) with an explicit jurisdiction tax code.
- {{site.name}} computes platform fee, VAT reserve and vendor net shares using deterministic half-even rounding, proving `gross == fee + tax + net` before committing.
- Partial refunds reference the original split ID and generate exact proportional contra-entries across all four ledger accounts.

## Real-time mill statements

Because every vendor account in {{site.name}} exposes posted, held and available sub-balances in under two milliseconds, Northloom embedded live T-account statements directly inside their seller portal—cutting Friday payout inquiries by 99.4%.
