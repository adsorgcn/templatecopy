---
name: KestrelMesh
tagline: Open-source MIT inference router and feature cache with sub-4ms tail latency
summary: KestrelMesh bridges the gap between VoltStore and HelixRun on the Pareto Frontier, pairing 3.9 ms p99 execution with full MIT self-hostability.
category: Inference & Model Runtime
license: MIT
versionTested: 2.7.1
runHash: sb-26w51-6d0c
testedAt: 2026-12-17
speedScore: 95
costScore: 81
reliabilityScore: 86
opennessScore: 93
p50Ms: 1.3
p50CiMs: 0.1
p99Ms: 3.9
p99CiMs: 0.2
coldStartMs: 6.1
throughputOps: 216000
costPerMillion: 0.68
idleFloorMonthly: 0
egressPerGb: 0.05
uptimePct: 99.961
durabilityRpo: "In-Memory Ring + Async Journal"
replicationRegions: "9 active regions"
selfHostable: "Yes (Container Orchestrator)"
wireProtocol: "gRPC + OpenAPI HTTP/2"
exportFormat: "Columnar IPC + Open Weights"
vendorUrl: https://kestrelmesh.example.org
affiliateUrl: https://partners.example.org/kestrelmesh?ref=scalebench
bestFor: Engineering orgs needing sub-4ms inference serving and feature caching without surrendering open-source self-hosting rights.
avoidIf: You need persistent relational joins or multi-region synchronous ACID transactions.
pros:
  - Achieves 3.9 ms (± 0.2 ms) p99 latency at 41% lower per-million cost than HelixRun
  - Sits on the global Cost-vs-Latency Pareto Frontier with 216,000 ops/s sustained throughput
  - MIT-licensed worker daemon deploys cleanly on private hardware or managed cloud
  - Zero monthly idle floor for bursty staging and production traffic
tradeoffs:
  - Container cold start (6.1 ms) is roughly double HelixRun's snapshot-restored 3.1 ms
  - Requires external durable object storage if long-term replay archives are needed
workloadCurve:
  - concurrency: 16
    p50: 0.9
    p99: 2.7
  - concurrency: 64
    p50: 1.3
    p99: 3.9
  - concurrency: 256
    p50: 2.2
    p99: 6.8
  - concurrency: 1024
    p50: 4.5
    p99: 12.6
pricingModel:
  baseMonthly: 0
  perMillionOps: 0.68
  perGbStorage: 0.20
  perGbEgress: 0.05
  freeOpsMillions: 4
---

## Harness Telemetry Analysis

**KestrelMesh 2.7.1** occupies the fourth vertex of our Cycle 2026-W51 Pareto Frontier. Across 50 harness runs at 64 threads, it posted `1.3 ms ± 0.1 ms` p50 and `3.9 ms ± 0.2 ms` p99 while pushing `216,000 ops/s` over HTTP/2 and gRPC streams.

Unlike closed cloud runtimes, KestrelMesh exposes every worker queue metric over standard text telemetry endpoints, allowing our lab harness to verify zero silent request drops during 1,024-thread saturation.

## Cost & Billing Behaviour

Priced at `$0.68` per million requests with `$0` monthly base commitment and 4 million free monthly calls, KestrelMesh saves roughly `$470/month` per billion requests compared with HelixRun while staying inside a 4-millisecond tail budget.

## Portability & Lock-In Audit

KestrelMesh scores `93/100` on portability. The entire inference router and feature cache is MIT-licensed, packaged as reproducible container images, and uses vendor-neutral columnar telemetry manifests.
