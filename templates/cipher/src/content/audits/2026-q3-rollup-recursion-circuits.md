---
title: "Recursive Proof Aggregation & State Rollup Batch Circuits"
firm: "Monolith Cryptographic Assurance"
date: 2026-08-24
commitHash: "4d7e20b9c15a"
protocolVersion: "1.3.0"
scope:
  - "circuits/state-rollup-batch (NP-CIR-01 constraint system)"
  - "circuits/cross-chain-header-proof (NP-CIR-03 non-native limb gates)"
  - "crates/nullproof-recursion (2-to-1 binary folding circuit & VK pinning)"
summary: "Constraint completeness and soundness audit covering recursive verification key pinning, sequential Sparse Merkle root chaining and 128-bit fee conservation."
counts:
  critical: 0
  high: 0
  medium: 1
  low: 1
  informational: 4
findings:
  - code: "MCA-01"
    severity: "Medium"
    title: "Pin child circuit verification-key digest inside recursive folding public accumulator"
    module: "nullproof-recursion/src/fold.rs"
    status: "Resolved"
    fixCommit: "59c0e812"
  - code: "MCA-02"
    severity: "Low"
    title: "Disallow zero-epoch batch submission in genesis transition boundary gate"
    module: "circuits/state-rollup-batch/src/lib.rs"
    status: "Resolved"
    fixCommit: "63f1a49b"
  - code: "MCA-03"
    severity: "Informational"
    title: "Unify big-endian byte packing helper between header hash and DA commitment gates"
    module: "circuits/cross-chain-header-proof/src/bytes.rs"
    status: "Resolved"
    fixCommit: "70d4b92e"
order: 2
---

Monolith Cryptographic Assurance reviewed the recursive folding tree and the `NP-CIR-01` and `NP-CIR-03` standard circuits. Differential fuzzing across 40 million mutated witness traces confirmed zero under-constrained transitions or verification-key substitution vectors after commit `59c0e812`.
