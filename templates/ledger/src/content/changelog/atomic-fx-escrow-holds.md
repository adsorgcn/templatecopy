---
title: Multi-leg FX escrow holds across 38 currencies
version: 2.14.0
date: 2026-12-02
summary: Place expiring escrow holds in one currency and settle partial or full captures into a second locked currency atomically.
kinds:
  - new
  - improved
---

## Cross-currency escrow without intermediate drift

Teams running cross-border marketplaces often collect a buyer deposit in one currency (`EUR`), hold it during transit or inspection, and disburse net proceeds to a supplier in another (`USD` or `GBP`). Previously, combining an escrow release with an FX quote required two sequential API calls paired by an application worker.

With **v2.14.0**, `POST /v1/holds/{id}/capture` accepts a locked `fx_quote_id` directly. {{site.name}} releases the origin encumbrance, bridges both currency pools through `acct_fx_position`, and credits the recipient's target currency account inside a single serializable commit.

## What else shipped

- **38 ISO-4217 minor-unit tables**: Added zero-decimal and three-decimal validation rules (`JPY`, `KRW`, `KWD`, `BHD`) so malformed decimal shifts reject with `422 Unprocessable Entity` before posting.
- **Hold expiry webhooks**: Expiring holds now emit `hold.expired` with the auto-generated contra-entry ID attached.
