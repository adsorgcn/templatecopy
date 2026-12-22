---
name: CinderVec
tagline: Apache-2.0 disk-resident HNSW vector and BM25 lexical hybrid index
summary: CinderVec delivers 0.985 recall@10 on 1536-dimension hybrid searches at $0.54/1M queries without forcing entire indexes into expensive DRAM.
category: Vector & Event Engine
license: Apache-2.0
versionTested: 1.14.2
runHash: sb-26w51-2a6c
testedAt: 2026-12-16
speedScore: 82
costScore: 86
reliabilityScore: 85
opennessScore: 91
p50Ms: 4.1
p50CiMs: 0.2
p99Ms: 14.2
p99CiMs: 0.6
coldStartMs: 19.4
throughputOps: 112000
costPerMillion: 0.54
idleFloorMonthly: 0
egressPerGb: 0.04
uptimePct: 99.958
durabilityRpo: "< 30 ms Quantized WAL"
replicationRegions: "7 active regions"
selfHostable: "Yes (Container Orchestrator)"
wireProtocol: "gRPC + REST JSON"
exportFormat: "Parquet Vectors + Flat Index"
vendorUrl: https://cindervec.example.org
bestFor: Retrieval-augmented generation, semantic product search, and hybrid keyword-plus-embedding workloads on a sensible RAM budget.
avoidIf: You only need exact primary-key lookups (use StrataKV or VoltStore for 2–3× faster p99).
pros:
  - Disk-aware quantized HNSW layout cuts memory footprint by 72% while holding 14.2 ms p99
  - Native single-pass fusion of dense embeddings and sparse BM25 lexical filters
  - Cost-optimal Vector & Event category leader at $0.54/1M hybrid queries and $0 idle floor
  - Full Apache-2.0 source license with lossless Parquet embedding export
tradeoffs:
  - Background graph re-indexing under heavy concurrent deletes adds ± 0.6 ms p99 variance
  - Cold-loading uncached quantized graph pages from object storage takes 19.4 ms
workloadCurve:
  - concurrency: 16
    p50: 2.8
    p99: 9.4
  - concurrency: 64
    p50: 4.1
    p99: 14.2
  - concurrency: 256
    p50: 7.3
    p99: 22.9
  - concurrency: 1024
    p50: 15.1
    p99: 39.4
pricingModel:
  baseMonthly: 0
  perMillionOps: 0.54
  perGbStorage: 0.14
  perGbEgress: 0.04
  freeOpsMillions: 5
---

## Harness Telemetry Analysis

Most managed vector stores keep full uncompressed float32 graphs pinned in DRAM, inflating monthly bills as collections cross 10 million items. **CinderVec 1.14.2** stores product-quantized navigation graphs in RAM while fetching full-precision rerank vectors from Gen5 NVMe in a single coalesced `io_uring` batch.

On our 64-thread hybrid retrieval benchmark (`top_k=10` with metadata filter), CinderVec posted `4.1 ms ± 0.2 ms` median latency and `14.2 ms ± 0.6 ms` p99 at `0.985` verified recall. Scalebench carries no affiliate tag on CinderVec links.

## Cost & Billing Behaviour

At `$0.54` per million hybrid queries, `$0.14/GiB` index storage, and `$0` monthly floor, CinderVec undercuts managed graph-vector clouds like TideGraph by nearly 3× while forming the low-cost anchor of the **Vector & Event Engine** Pareto Frontier.

## Portability & Lock-In Audit

CinderVec earns `91/100` on openness: every index segment, quantization codebook, and metadata column exports directly to standard Parquet tables under an Apache-2.0 license.
