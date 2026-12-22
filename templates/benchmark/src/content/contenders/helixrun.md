---
name: HelixRun
tagline: Pre-warmed tensor and embedding inference fabric with 2.4 ms p99 execution
summary: HelixRun dominates raw speed across every concurrency tier, posting a 2.4 ms p99 tail latency and 3.1 ms cold start on the high-velocity end of the Pareto Frontier.
category: Inference & Model Runtime
license: Proprietary Cloud
awardBadge: Fastest Cold Start
versionTested: 5.1.0
runHash: sb-26w51-9a2f
testedAt: 2026-12-17
speedScore: 99
costScore: 72
reliabilityScore: 92
opennessScore: 58
p50Ms: 0.9
p50CiMs: 0.05
p99Ms: 2.4
p99CiMs: 0.1
coldStartMs: 3.1
throughputOps: 248000
costPerMillion: 1.15
idleFloorMonthly: 19
egressPerGb: 0.07
uptimePct: 99.982
durabilityRpo: "Stateless + Signed Audit Log"
replicationRegions: "14 active regions"
selfHostable: "Managed Cloud Only"
wireProtocol: "gRPC + HTTP/2 Streaming"
exportFormat: "OpenAPI Schema + Columnar IPC"
vendorUrl: https://helixrun.example.org
affiliateUrl: https://partners.example.org/helixrun?ref=scalebench
bestFor: User-facing realtime ranking, autocomplete, and token-routing pipelines with strict sub-5ms SLA budgets.
avoidIf: You need on-premise self-hosting or operate low-utilization hobby services sensitive to a $19/month base floor.
pros:
  - Fastest p50 (0.9 ms) and p99 (2.4 ms ± 0.1 ms) measured in Cycle 2026-W51
  - Instant 3.1 ms snapshot-restored cold start eliminates scale-from-zero request cliffs
  - Sustains 248,000 requests/s across 14 global regions with automatic tail-hedging
  - Keeps 1,024-thread burst p99 under 7.2 ms where competing runtimes queue past 25 ms
tradeoffs:
  - Proprietary managed runtime cannot be deployed on private bare-metal clusters
  - Higher $1.15/1M invocation rate plus a $19/month workspace base fee
workloadCurve:
  - concurrency: 16
    p50: 0.7
    p99: 1.8
  - concurrency: 64
    p50: 0.9
    p99: 2.4
  - concurrency: 256
    p50: 1.5
    p99: 4.1
  - concurrency: 1024
    p50: 2.9
    p99: 7.2
pricingModel:
  baseMonthly: 19
  perMillionOps: 1.15
  perGbStorage: 0.25
  perGbEgress: 0.07
  freeOpsMillions: 2
---

## Harness Telemetry Analysis

When you drag our **Speed & p99 Latency** weight slider upward or select the **Low-Latency Realtime** preset, **HelixRun 5.1.0** vaults immediately to #1 (`92.9` weighted score). Using memory-mapped micro-VM restore pools and RDMA-style kernel bypass inside its worker fabric, HelixRun completed 64-thread inference routing calls in `0.9 ms ± 0.05 ms` median and `2.4 ms ± 0.1 ms` p99.

Even under our brutal 1,024-thread cold-burst test, HelixRun initialized fresh worker slots in `3.1 ms` and capped burst p99 at `7.2 ms`.

## Cost & Billing Behaviour

Speed at this tier carries a clear price premium: `$1.15` per million invocations above the 2M included tier, plus a `$19/month` active workspace floor. Because no cheaper platform comes within `1.5 ms` of its p99 tail, HelixRun remains strictly non-dominated on the right-hand anchor of the Pareto Frontier.

## Portability & Lock-In Audit

HelixRun scores `58/100` on openness. While request/response contracts use standard gRPC and OpenAPI schemas and execution traces export in columnar IPC format, the runtime scheduler itself is closed-source and cloud-only.
