---
company: Kestrel Freight
headline: How Kestrel Freight cut month-end customs reconciliation from nine days to forty minutes
summary: Kestrel replaced four spreadsheet batches and nightly cron scripts with atomic multi-currency escrow entries across seventeen port corridors.
industry: Cross-border freight & customs
size: 310 employees
region: North America & Northern Europe
wordmark: serif
cover: escrow-vault
quote:
  text: Before Clearbook, a vessel delay in Rotterdam meant manually backing out duty reserves across three currencies. Now every container sits in its own balanced escrow account until the customs stamp clears.
  name: Jonas Lindholm
  role: VP of Finance & Treasury, Kestrel Freight
stats:
  - value: 40 min
    label: Month-end close (down from 9 days)
  - value: 0.00 Δ
    label: Unexplained FX rounding drift over 14 months
  - value: 17
    label: Port currencies settled on one chart of accounts
date: 2026-10-18
---

## Four spreadsheets for every container

Kestrel Freight coordinates ocean and rail shipments for mid-market manufacturers shipping between Baltic, North Sea and Atlantic ports. Every booking involves at least four financial legs: the shipper's upfront freight deposit, estimated import duties held in local currency, terminal handling disbursements, and Kestrel's brokerage margin.

Historically, Kestrel's application database recorded bookings as single mutable rows (`status = 'paid'`, `duty_estimate = 4120.50`). Whenever a customs authority adjusted a tariff classification mid-transit or released a partial bond refund, engineers patched row values in place while finance teams maintained parallel spreadsheets to reconstruct what had actually happened on any calendar cutoff date.

## Modeling shipments as escrow holds

During a six-week migration, Kestrel mapped each shipment bill of lading to a dedicated sub-ledger structure in {{site.name}}:

1. **Booking capture** posts a single `POST /v1/entries` group debiting the customer clearing account and crediting segregated pending accounts for ocean carriage, customs duty escrow, and brokerage fee revenue.
2. **Port disbursement** draws directly against the shipment's escrow hold via `POST /v1/holds`, guaranteeing that terminal payouts never exceed collected reserves without an explicit treasury top-up leg.
3. **Final release** sweeps any unused duty reserve back to the shipper's credit balance and emits a sequence-numbered `entry.reconciled` webhook to Kestrel's general ledger export pipeline.

> "Auditors used to sample fifty shipments and spend two weeks asking why an amended invoice didn't match the bank batch. Today we hand them an immutable sequence slice and every cent ties out on the first pass."

## What changed at month-end

Within two quarters on {{site.name}}, Kestrel retired 11,400 lines of custom reconciliation batch code. Point-in-time balance queries (`GET /v1/balances?as_of_sequence=...`) allow their treasury controllers to close regional books at midnight UTC without freezing live shipment bookings.
