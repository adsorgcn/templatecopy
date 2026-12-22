---
title: Per-account monotonic sequences on reconciliation webhooks
version: 2.10.0
date: 2026-09-03
summary: Every entry.reconciled event now carries an account_sequences map so downstream consumers can discard out-of-order deliveries in O(1).
kinds:
  - new
  - security
---

## Deterministic ordering over an unordered internet

Even when webhooks leave our transactional outbox in strict commit order, middleboxes, TLS handshakes and worker thread scheduling on the receiving end frequently invert two events separated by a few milliseconds.

Every `entry.reconciled` payload now includes `account_sequences`: a map from each touched `acct_*` identifier to its contiguous integer version (`108`, `109`, `110`). Downstream projections simply store `last_seen_seq` per account—if an event arrives late, you can safely ignore it; if a gap appears, you know immediately to await the missing delivery.
