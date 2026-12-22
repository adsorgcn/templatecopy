---
name: QuarryDB
tagline: Vectorized columnar analytical SQL store built for fast aggregations at $0.38/1M queries
summary: QuarryDB pairs Apache-2.0 openness with low-cost vectorized analytical scans, anchoring the cost-efficient vertex of the SQL category frontier.
category: Relational & Analytical SQL
license: Apache-2.0
versionTested: 6.0.3
runHash: sb-26w51-5f1a
testedAt: 2026-12-15
speedScore: 79
costScore: 90
reliabilityScore: 88
opennessScore: 92
p50Ms: 5.4
p50CiMs: 0.3
p99Ms: 18.6
p99CiMs: 0.9
coldStartMs: 24.0
throughputOps: 132000
costPerMillion: 0.38
idleFloorMonthly: 0
egressPerGb: 0.03
uptimePct: 99.971
durabilityRpo: "< 25 ms Object Segment Flush"
replicationRegions: "9 active regions"
selfHostable: "Yes (Single Binary)"
wireProtocol: "SQL Wire v3 + HTTP Columnar"
exportFormat: "Native Parquet + CSV"
vendorUrl: https://quarrydb.example.org
bestFor: Customer-facing analytics dashboards, usage billing rollups, and wide-table event slicing over billions of rows.
avoidIf: Your workload consists primarily of single-row OLTP point updates or sub-5ms session lookups.
pros:
  - Exceptional $0.38/1M query unit economics with zero monthly idle floor for analytical SQL
  - Native columnar Parquet storage layout eliminates export translation overhead completely
  - Sustains 132,000 vectorized batch operations/s across 64 concurrent worker threads
  - Apache-2.0 single-binary distribution runs locally on laptops and production servers alike
tradeoffs:
  - Point-lookup p99 (18.6 ms ± 0.9 ms) is higher than row-oriented OLTP or key-value engines
  - Cold-starting detached analytical compute over cold object segments takes 24.0 ms
workloadCurve:
  - concurrency: 16
    p50: 3.9
    p99: 12.4
  - concurrency: 64
    p50: 5.4
    p99: 18.6
  - concurrency: 256
    p50: 9.1
    p99: 27.8
  - concurrency: 1024
    p50: 18.2
    p99: 46.5
pricingModel:
  baseMonthly: 0
  perMillionOps: 0.38
  perGbStorage: 0.08
  perGbEgress: 0.03
  freeOpsMillions: 8
---

## Harness Telemetry Analysis

**QuarryDB 6.0.3** separates stateless vectorized SIMD query workers from immutable columnar storage segments. Because every query scans compressed column stripes rather than row B-trees, single-key point lookups carry a `5.4 ms ± 0.3 ms` median and `18.6 ms ± 0.9 ms` p99 overhead — yet multi-million-row rollup queries complete within virtually the same latency envelope.

Scalebench holds no affiliate agreement with QuarryDB; all links point directly to its open project site.

## Cost & Billing Behaviour

Storage costs just `$0.08/GiB-month` thanks to 6× dictionary-plus-Zstd columnar compression, paired with `$0.38` per million query units and `$0.03/GiB` egress. When filtering our leaderboard to **Relational & Analytical SQL**, QuarryDB and LoomSQL form the two-point Pareto Frontier: QuarryDB wins on cost efficiency while LoomSQL wins on transactional tail latency and zero-RPO consensus.

## Portability & Lock-In Audit

Because QuarryDB writes standard Parquet files as its native primary storage format under an Apache-2.0 license (`92/100` openness), migrating data out requires zero transformation — external query engines can read its storage buckets directly.
