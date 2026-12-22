---
name: VoltStore
tagline: Hybrid NVMe key-value and document engine with deterministic quorum reads
summary: VoltStore balances sub-6ms p99 tail latency with predictable per-operation billing, sitting directly on the sweet spot of the Cycle 2026-W51 Cost-vs-Latency Pareto Frontier.
category: Edge & Key-Value Store
license: Source-Available
awardBadge: Best Overall
versionTested: 3.8.2
runHash: sb-26w51-8f3a
testedAt: 2026-12-16
speedScore: 92
costScore: 91
reliabilityScore: 93
opennessScore: 84
p50Ms: 1.6
p50CiMs: 0.1
p99Ms: 5.2
p99CiMs: 0.2
coldStartMs: 5.4
throughputOps: 194000
costPerMillion: 0.42
idleFloorMonthly: 0
egressPerGb: 0.04
uptimePct: 99.988
durabilityRpo: "< 15 ms Quorum WAL"
replicationRegions: "11 active regions"
selfHostable: "Yes (Single Binary)"
wireProtocol: "HTTP/2 + Binary Multiplex"
exportFormat: "Parquet + Raw WAL Zstd"
vendorUrl: https://voltstore.example.org
affiliateUrl: https://partners.example.org/voltstore?ref=scalebench
bestFor: Teams running mixed read/write operational workloads that need predictable tail latency without idle capacity minimums.
avoidIf: Your governance mandate requires a strict OSI-approved permissive license rather than source-available terms.
pros:
  - Holds p99 latency at 5.2 ms (± 0.2 ms) across 50 consecutive 64-thread runs with zero compaction stalls
  - True $0/month idle floor with flat $0.42 per million 4 KB operations and low $0.04/GiB outbound egress
  - Clean single-binary local emulator and automated Parquet snapshot export every 15 minutes
  - Eleven-region active-active read replicas with bounded staleness windows
tradeoffs:
  - Source-available license restricts competing managed-hosting resale
  - Write latency climbs above 14 ms when payload sizes exceed 256 KB per document
workloadCurve:
  - concurrency: 16
    p50: 1.1
    p99: 3.4
  - concurrency: 64
    p50: 1.6
    p99: 5.2
  - concurrency: 256
    p50: 2.8
    p99: 8.9
  - concurrency: 1024
    p50: 5.9
    p99: 16.4
pricingModel:
  baseMonthly: 0
  perMillionOps: 0.42
  perGbStorage: 0.18
  perGbEgress: 0.04
  freeOpsMillions: 5
---

## Harness Telemetry Analysis

On our isolated 64-core bare-metal harness, **VoltStore 3.8.2** delivered the highest balanced composite score (`90.7` under default `35 / 30 / 20 / 15` weights) across all ten platforms evaluated in Cycle 2026-W51. Where many serverless key-value stores exhibit periodic 40–90 ms tail spikes during background LSM-tree compaction, VoltStore paces its flush threads using token-bucket I/O scheduling on direct NVMe queues.

Across 50 independent steady-state runs at 64 concurrent worker threads, median `p50` latency settled at `1.6 ms ± 0.1 ms` while `p99` stayed locked at `5.2 ms ± 0.2 ms`. Under our 1,024-thread burst step, VoltStore degraded gracefully to `16.4 ms` p99 without dropping connections or tripping rate-limit resets.

## Cost & Billing Behaviour

VoltStore meters operations in 4 KB payload increments with zero monthly minimum commitment (`$0.00` idle floor) and includes the first 5 million monthly operations at no charge. Unlike platforms that subsidize operation rates only to charge `$0.12–$0.18/GiB` on network egress, VoltStore bills outbound transfer at `$0.04/GiB`, keeping total ownership cost linear as read fan-out grows.

## Portability & Lock-In Audit

Although VoltStore uses a source-available license rather than MIT or Apache-2.0, its operational portability score remains solid (`84/100`) because the complete engine compiles into a standalone self-hostable binary and streams continuous incremental snapshots in standard columnar Parquet and Zstd-compressed WAL segments.
