---
name: BorealCache
tagline: Ultra-lean memory-tiered cache and state engine built for bootstrapped unit economics
summary: At $0.14 per million operations and MIT licensing, BorealCache anchors the low-cost origin of the Pareto Frontier while holding p99 under 12 ms.
category: Edge & Key-Value Store
license: MIT
awardBadge: Best Value
versionTested: 1.19.4
runHash: sb-26w51-1b7d
testedAt: 2026-12-15
speedScore: 85
costScore: 99
reliabilityScore: 81
opennessScore: 94
p50Ms: 2.9
p50CiMs: 0.2
p99Ms: 11.4
p99CiMs: 0.5
coldStartMs: 10.8
throughputOps: 148000
costPerMillion: 0.14
idleFloorMonthly: 0
egressPerGb: 0.02
uptimePct: 99.935
durabilityRpo: "Async 100 ms Checkpoint"
replicationRegions: "6 active regions"
selfHostable: "Yes (Single Binary)"
wireProtocol: "RESP-Compatible Binary"
exportFormat: "Zstd Snapshot + CSV/JSONL"
vendorUrl: https://borealcache.example.org
bestFor: High-volume read caches, session stores, and rate limiters where unit cost per million requests is the primary constraint.
avoidIf: You cannot tolerate a 100 ms checkpoint window during an unexpected primary node power loss.
pros:
  - Lowest measured operational cost in the entire lab at $0.14 per million 4 KB operations
  - Minimal $0.02/GiB outbound egress rate eliminates bandwidth bill shock on read-heavy workloads
  - Permissive MIT codebase runs identically in 64 MiB RAM containers or bare-metal nodes
  - Anchors the left-most Pareto-optimal position on our Cost-vs-Latency curve
tradeoffs:
  - Periodic 100 ms NVMe checkpointing means recent writes can roll back on abrupt primary crash
  - Tail latency widens to 29.5 ms at 1,024 concurrent threads due to single-queue memory eviction
workloadCurve:
  - concurrency: 16
    p50: 1.9
    p99: 7.2
  - concurrency: 64
    p50: 2.9
    p99: 11.4
  - concurrency: 256
    p50: 5.2
    p99: 17.6
  - concurrency: 1024
    p50: 11.4
    p99: 29.5
pricingModel:
  baseMonthly: 0
  perMillionOps: 0.14
  perGbStorage: 0.10
  perGbEgress: 0.02
  freeOpsMillions: 15
---

## Harness Telemetry Analysis

**BorealCache 1.19.4** was designed around a straightforward engineering premise: trade synchronous multi-node write quorum for DRAM-plus-NVMe slab simplicity, and pass the hardware savings directly to users. On our 64-thread harness sweep, BorealCache recorded `2.9 ms ± 0.2 ms` median latency and `11.4 ms ± 0.5 ms` p99 tail latency while sustaining `148,000 ops/s`.

Note that Scalebench maintains no affiliate relationship with BorealCache; outbound links go straight to the project domain without referral tags.

## Cost & Billing Behaviour

BorealCache wins our **Bootstrapped Budget** preset (`93.7` weighted score) by a wide margin. At `$0.14/1M ops`, `$0.10/GiB` storage, and `$0.02/GiB` egress — paired with 15 million free monthly operations — a workload executing 200 million monthly lookups with 40 GiB stored and 80 GiB egress costs just `$31.50/month`.

## Portability & Lock-In Audit

Released under the MIT license with zero proprietary control-plane dependencies, BorealCache exports point-in-time Zstd slab files and plain JSONL dumps that import cleanly into any key-value store.
