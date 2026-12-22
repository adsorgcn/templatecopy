---
title: "Hosted Prover Coordinator, Ephemeral Witness Enclaves & gRPC Transport"
firm: "Vane Distributed Systems Audit"
date: 2026-05-11
commitHash: "c19b54e08a31"
protocolVersion: "1.2.1"
scope:
  - "services/prover-coordinator (multi-GPU job scheduler & tenant quotas)"
  - "services/witness-enclave (mlock non-swappable RAM allocator & zeroizer)"
  - "proto/nullproof/v1 (gRPC framing, payload bounds & mTLS auth)"
summary: "Infrastructure and memory-safety review verifying zero-retention witness wiping, GPU device buffer zeroization and denial-of-service circuit complexity caps."
counts:
  critical: 0
  high: 0
  medium: 0
  low: 3
  informational: 2
findings:
  - code: "VDS-01"
    severity: "Low"
    title: "Zeroize GPU pinned host-staging DMA buffers on worker panic unwind"
    module: "witness-enclave/src/dma_guard.rs"
    status: "Resolved"
    fixCommit: "d42a71f9"
  - code: "VDS-02"
    severity: "Low"
    title: "Cap decompression stream ratio on inbound gRPC witness frames to 32 MB"
    module: "prover-coordinator/src/ingress.rs"
    status: "Resolved"
    fixCommit: "e83c05b4"
  - code: "VDS-03"
    severity: "Low"
    title: "Rotate ephemeral worker TLS session tickets every 15 minutes"
    module: "prover-coordinator/src/tls.rs"
    status: "Resolved"
    fixCommit: "f19d82c7"
order: 3
---

Vane Distributed Systems Audit inspected the hosted proving cluster runtime, simulating worker crashes, malformed witness streams and multi-tenant GPU contention. Cold memory dumps after simulated panics confirmed complete `Drop`-guarded zeroization of both host `mlock` pages and GPU staging buffers.
