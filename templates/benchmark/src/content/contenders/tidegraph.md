---
name: TideGraph
tagline: Managed multi-hop knowledge graph and vector traversal cloud with enterprise SLA guarantees
summary: TideGraph offers 99.991% availability and multi-hop graph-plus-vector queries out of the box, though high per-query pricing and closed licensing weigh down its composite rank.
category: Vector & Event Engine
license: Proprietary Cloud
versionTested: 4.9.0
runHash: sb-26w51-0c5e
testedAt: 2026-12-15
speedScore: 77
costScore: 64
reliabilityScore: 94
opennessScore: 52
p50Ms: 4.9
p50CiMs: 0.3
p99Ms: 16.5
p99CiMs: 0.8
coldStartMs: 28.6
throughputOps: 88000
costPerMillion: 1.48
idleFloorMonthly: 49
egressPerGb: 0.09
uptimePct: 99.991
durabilityRpo: "< 5 ms Multi-AZ Quorum"
replicationRegions: "13 active regions"
selfHostable: "Managed Cloud Only"
wireProtocol: "HTTPS GraphQL + gRPC"
exportFormat: "JSONL Bulk Export Job"
vendorUrl: https://tidegraph.example.org
affiliateUrl: https://partners.example.org/tidegraph?ref=scalebench
bestFor: Compliance and fraud-detection teams executing 3-hop entity traversal combined with embedding similarity in one managed service.
avoidIf: You want Pareto-optimal cost/latency efficiency or require local self-hosted containers for CI and air-gapped environments.
pros:
  - High 99.991% 90-day uptime across 13 regions with automated multi-zone failover
  - Executes combined 3-hop adjacency traversals and vector similarity in a single round-trip
  - Granular row-and-edge RBAC audit trails built into the managed control plane
tradeoffs:
  - Highest unit price in the lab ($1.48/1M ops, $49/month idle floor, $0.09/GiB egress)
  - Strictly dominated on pure Cost-vs-p99 telemetry by CinderVec and AnvilStream
  - Closed-source cloud-only engine with asynchronous JSONL batch export jobs
workloadCurve:
  - concurrency: 16
    p50: 3.5
    p99: 11.2
  - concurrency: 64
    p50: 4.9
    p99: 16.5
  - concurrency: 256
    p50: 8.8
    p99: 26.4
  - concurrency: 1024
    p50: 19.6
    p99: 48.2
pricingModel:
  baseMonthly: 49
  perMillionOps: 1.48
  perGbStorage: 0.32
  perGbEgress: 0.09
  freeOpsMillions: 1
---

## Harness Telemetry Analysis

Publishing an honest benchmark means keeping dominated contenders in the matrix rather than hiding poor value. **TideGraph 4.9.0** is a capable managed graph-and-vector service with strong operational availability (`99.991%` over 90 days), posting `4.9 ms ± 0.3 ms` p50 and `16.5 ms ± 0.8 ms` p99 at 64 concurrent threads.

However, when evaluated purely on normalized latency versus unit cost, TideGraph sits well above and to the right of the Pareto Frontier: **CinderVec** delivers `2.3 ms` faster p99 at roughly one-third the cost (`$0.54` vs `$1.48` per million operations).

## Cost & Billing Behaviour

Between its `$49/month` cluster floor, `$1.48/1M` operation charge, `$0.32/GiB` storage, and `$0.09/GiB` egress fee, TideGraph quickly becomes expensive once traffic scales past 50 million monthly traversals. It earns its keep only if your team actively relies on its native multi-hop graph permission model.

## Portability & Lock-In Audit

TideGraph records the lowest portability score in Cycle 2026-W51 (`52/100`). There is no local self-hostable binary — developers must hit remote staging namespaces even during CI tests — and full dataset exports run as queued JSONL dump jobs rather than direct columnar snapshots.
