---
title: Tail-Latency Traps When Quorum Writes Cross Availability Zones
description: Measuring the exact millisecond tax of 3-zone synchronous Raft consensus versus bounded-staleness WAL replication across 50 fault-injected runs.
date: 2026-12-12
author: kenji-takahashi
figure: quorum-tail
keyFinding: Three-zone synchronous consensus adds a 7.6 ms p99 floor over single-zone WAL commits, but eliminates the 14-to-95 row rollback window measured during abrupt primary kill tests.
contendersTested:
  - loomsql
  - voltstore
  - borealcache
  - anvilstream
tags:
  - Quorum Consensus
  - Crash Recovery RPO
  - Fault Injection
---

## Speed Without Durability Context Is Misleading

Comparing a memory-checkpointed cache directly against a three-zone synchronous SQL database on a single unweighted latency bar is one of the oldest tricks in database marketing. Of course acknowledging a write from volatile RAM is faster than waiting for two remote availability zones to flush `O_DIRECT` NVMe journals — until the primary power rail trips.

That is why {{site.name}} pairs every `p99` measurement with **Crash-Recovery RPO** and a dedicated **Reliability & Uptime** weight slider.

## Fault-Injection Results Across Four Durability Models

During our mid-sweep power-cut simulation (`SIGKILL` + immediate block-device detach on the active leader at `60,000 writes/s`), we counted acknowledged client writes that failed to appear after replica promotion:

- **LoomSQL (`0 ms Sync 3-Zone Raft`):** `0` lost rows across all 50 kill runs. Failover completed in `180 ms`, with steady-state `p99` holding at `12.8 ms ± 0.4 ms`.
- **AnvilStream (`< 10 ms Replicated Log`):** `0` lost frames when producer `ack=quorum` is enabled (`9.6 ms ± 0.4 ms` p99).
- **VoltStore (`< 15 ms Quorum WAL`):** `0` lost writes inside the local quorum ring; cross-region async followers trailed by `11.4 ms` median.
- **BorealCache (`Async 100 ms Checkpoint`):** Median `42` uncheckpointed writes rolled back on abrupt primary power loss — completely acceptable for ephemeral rate-limiting or session caches, unacceptable for financial ledgers.

> Never pay the cross-zone quorum tax on regenerable cache state, and never put ledger mutations on an asynchronous checkpoint loop.

Use our [Head-to-Head Matrix](/compare/?c=loomsql,voltstore,borealcache) to inspect all fourteen durability and latency rows side by side.
