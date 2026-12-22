---
name: AnvilStream
tagline: Low-jitter append-only event log and materialized stream store with 9.6 ms p99 commit
summary: AnvilStream leads the Vector & Event Engine category on tail-latency determinism, committing ordered streams at 9.6 ms p99 and 185,000 events/s.
category: Vector & Event Engine
license: Source-Available
versionTested: 3.2.4
runHash: sb-26w51-7b4d
testedAt: 2026-12-17
speedScore: 88
costScore: 83
reliabilityScore: 91
opennessScore: 76
p50Ms: 2.7
p50CiMs: 0.1
p99Ms: 9.6
p99CiMs: 0.4
coldStartMs: 14.2
throughputOps: 185000
costPerMillion: 0.62
idleFloorMonthly: 9
egressPerGb: 0.04
uptimePct: 99.979
durabilityRpo: "< 10 ms Replicated Log"
replicationRegions: "10 active regions"
selfHostable: "Yes (Single Binary)"
wireProtocol: "Binary Frame + WebSocket"
exportFormat: "Parquet + Segment Archive"
vendorUrl: https://anvilstream.example.org
affiliateUrl: https://partners.example.org/anvilstream?ref=scalebench
bestFor: Ordered webhook ingestion, audit pipelines, and realtime agent event buses requiring deterministic replay.
avoidIf: You need ad-hoc relational SQL joins or strict OSI open-source licensing.
pros:
  - Fastest p99 latency (9.6 ms ± 0.4 ms) and highest throughput (185,000 ops/s) among Vector & Event engines
  - Zero garbage-collection pauses thanks to pre-allocated ring buffers on raw NVMe partitions
  - Built-in deterministic offset replay and dead-letter compaction without external brokers
  - Modest $9/month partition floor with flat $0.62/1M appended or consumed frames
tradeoffs:
  - Source-available license prohibits offering AnvilStream as a third-party hosted service
  - Ad-hoc historical filtering outside partition keys requires exporting segments to an analytical SQL store
workloadCurve:
  - concurrency: 16
    p50: 1.8
    p99: 6.1
  - concurrency: 64
    p50: 2.7
    p99: 9.6
  - concurrency: 256
    p50: 4.4
    p99: 14.8
  - concurrency: 1024
    p50: 8.7
    p99: 23.4
pricingModel:
  baseMonthly: 9
  perMillionOps: 0.62
  perGbStorage: 0.12
  perGbEgress: 0.04
  freeOpsMillions: 5
---

## Harness Telemetry Analysis

**AnvilStream 3.2.4** replaces JVM-heavy broker clusters with a single C++/Rust-style pre-allocated log engine wired directly to Linux `io_uring`. At 64 concurrent producer/consumer threads, AnvilStream held median commit-to-consume latency at `2.7 ms ± 0.1 ms` and `p99` at `9.6 ms ± 0.4 ms` across 50 harness sweeps.

Within the **Vector & Event Engine** category filter, AnvilStream anchors the low-latency end of the category Pareto Frontier.

## Cost & Billing Behaviour

AnvilStream charges a `$9/month` active namespace base plus `$0.62` per million 4 KB event frames and `$0.12/GiB` retained log storage. Because consumer fan-out within the same region incurs zero intra-zone fee and outbound egress is capped at `$0.04/GiB`, multi-consumer pipelines stay predictable.

## Portability & Lock-In Audit

Scoring `76/100` on openness, AnvilStream ships a single self-hostable binary and continuously archives closed log segments to open Parquet files, offset only by its non-OSI source-available license clause.
