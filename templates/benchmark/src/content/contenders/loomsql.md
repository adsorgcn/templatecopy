---
name: LoomSQL
tagline: Distributed transactional SQL engine with 3-zone zero-RPO synchronous Raft consensus
summary: LoomSQL dominates our Strict Enterprise preset with 99.996% measured 90-day availability, 0 ms crash-recovery RPO, and Apache-2.0 source portability.
category: Relational & Analytical SQL
license: Apache-2.0
versionTested: 4.3.5
runHash: sb-26w51-3e8b
testedAt: 2026-12-16
speedScore: 84
costScore: 78
reliabilityScore: 99
opennessScore: 90
p50Ms: 3.8
p50CiMs: 0.2
p99Ms: 12.8
p99CiMs: 0.4
coldStartMs: 18.5
throughputOps: 96000
costPerMillion: 0.88
idleFloorMonthly: 29
egressPerGb: 0.06
uptimePct: 99.996
durabilityRpo: "0 ms Sync 3-Zone Raft"
replicationRegions: "12 active regions"
selfHostable: "Yes (Container Orchestrator)"
wireProtocol: "SQL Wire v3 + TLS Multiplex"
exportFormat: "SQL Dump + Logical CDC Stream"
vendorUrl: https://loomsql.example.org
affiliateUrl: https://partners.example.org/loomsql?ref=scalebench
bestFor: Core billing ledgers, inventory reservations, and regulated SaaS state where zero committed-row loss outweighs sub-5ms speed.
avoidIf: You are running ephemeral caches or high-fan-out telemetry ingest that does not need serializable SQL consensus.
pros:
  - Highest reliability score in the lab (99/100) with 99.996% measured 90-day uptime
  - True 0 ms RPO via three-zone synchronous quorum commits before acknowledging client writes
  - Tight ± 0.4 ms confidence interval on 12.8 ms p99 even during simulated single-zone fault injection
  - Apache-2.0 core with standard SQL Wire v3 compatibility and live logical change-data streaming
tradeoffs:
  - Synchronous cross-zone consensus adds ~4 ms baseline latency floor compared with single-zone KV stores
  - Dedicated $29/month three-voter cluster minimum makes tiny hobby deployments uneconomical
workloadCurve:
  - concurrency: 16
    p50: 2.9
    p99: 8.6
  - concurrency: 64
    p50: 3.8
    p99: 12.8
  - concurrency: 256
    p50: 6.4
    p99: 19.2
  - concurrency: 1024
    p50: 13.8
    p99: 34.0
pricingModel:
  baseMonthly: 29
  perMillionOps: 0.88
  perGbStorage: 0.24
  perGbEgress: 0.06
  freeOpsMillions: 3
---

## Harness Telemetry Analysis

Select the **Strict Enterprise** workload preset (`Reliability: 60`) and **LoomSQL 4.3.5** moves straight to #1 (`93.0` weighted score). Unlike eventual-consistency key-value stores that acknowledge writes from a single node's memory buffer, every LoomSQL mutation completes a three-zone Raft quorum round-trip onto direct Gen5 NVMe journals before returning success.

Even with full serializable isolation enabled, LoomSQL held 64-thread `p50` at `3.8 ms ± 0.2 ms` and `p99` at `12.8 ms ± 0.4 ms`. During our mid-run primary node kill test, leader failover completed in `180 ms` with zero lost transactions.

## Cost & Billing Behaviour

Three-way synchronous storage and dedicated consensus voters cost `$29/month` base plus `$0.88` per million SQL statements beyond the 3M included tier. On our Relational & Analytical SQL category view, LoomSQL shares the SQL Pareto Frontier alongside columnar engine QuarryDB.

## Portability & Lock-In Audit

LoomSQL is licensed under Apache-2.0 and speaks standard SQL Wire v3, meaning existing migration scripts, connection poolers, and logical CDC consumers connect without proprietary SDK rewrites.
