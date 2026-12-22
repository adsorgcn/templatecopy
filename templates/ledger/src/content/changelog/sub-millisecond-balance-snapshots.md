---
title: Historical as-of-sequence balance snapshots in 1.6 ms
version: 2.12.2
date: 2026-10-24
summary: Materialized checkpoint trees cut point-in-time trial balance queries by 78% on high-volume merchant accounts.
kinds:
  - improved
  - fixed
---

## Instant cutoff queries without locking writers

Hot revenue and fee accounts accumulate millions of credit legs per month. Recomputing `as_of_sequence` historical balances previously scanned delta segments from the nearest hourly checkpoint.

We replaced linear segment scans with a Fenwick-indexed checkpoint tree maintained inline at commit time:

- Median `GET /v1/balances?as_of_sequence=...` latency dropped from **7.4 ms** to **1.6 ms** on accounts exceeding 10 million legs.
- Fixed an edge case where querying sequence `0` on a newly provisioned account returned `404` instead of a zeroed balance envelope.
