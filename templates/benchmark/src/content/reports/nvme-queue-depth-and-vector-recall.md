---
title: NVMe Queue Depth Saturation vs. HNSW Recall at 50 Million Vectors
description: Benchmarking disk-resident quantized vector graphs against DRAM-pinned clouds on dual Enterprise Gen5 NVMe drives under concurrent hybrid filters.
date: 2026-11-27
author: maren-solberg
figure: nvme-queue
keyFinding: Coalesced io_uring NVMe reads at queue depth 32 achieve 0.985 recall@10 within 14.2 ms p99 while cutting RAM allocation by 72%.
contendersTested:
  - cindervec
  - tidegraph
  - anvilstream
  - quarrydb
tags:
  - Vector Search
  - Gen5 NVMe
  - Recall vs Latency
---

## Breaking the DRAM-Only Vector Bottleneck

Pinning fifty million 1,536-dimension `float32` embeddings plus HNSW adjacency lists entirely inside volatile DRAM consumes roughly `340 GiB` of cluster memory before serving a single query. Modern Enterprise Gen5 NVMe drives sustain over `1.4M random 4 KB IOPS` per device — provided the storage engine submits batched asynchronous queue depths rather than serialized page faults.

## Queue Depth Telemetry on Our Reference Node

On our dual 3.84 TB Gen5 NVMe reference harness (`Linux 6.12.4 LTS`, direct `O_DIRECT` + `io_uring` submission rings), we profiled **CinderVec 1.14.2** against **TideGraph 4.9.0** across `ef_search` values from `32` to `256`:

- At `ef_search = 96`, **CinderVec** submitted an average batch of `18` coalesced NVMe reads per rerank pass, achieving `0.985 recall@10` at `4.1 ms ± 0.2 ms` p50 and `14.2 ms ± 0.6 ms` p99.
- Raising concurrent threads from `64` to `256` increased per-drive NVMe queue depth from `14` to `41`, keeping drive read latency below `115 µs` at the block layer and holding CinderVec `p99` under `23 ms`.
- **TideGraph** required `3.1×` higher monthly cluster spend to keep equivalent graph partitions memory-resident, yet posted a slower `16.5 ms ± 0.8 ms` p99 due to multi-hop authorization middleware overhead.

For teams building retrieval pipelines, inspect the full **Vector & Event Engine** slice on our [Filterable Leaderboard](/leaderboard/?cat=Vector+%26+Event+Engine) to export the raw CSV metrics.
