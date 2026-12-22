---
title: "Core Field Arithmetic, LogUp Lookup Tables & Polynomial Commitment Verifier"
firm: "Kestrel Formal Verification Labs"
date: 2026-11-18
commitHash: "8f3a91c4e7b2"
protocolVersion: "1.4.2"
scope:
  - "crates/nullproof-field (Goldilocks-extension & 254-bit scalar limb arithmetic)"
  - "crates/nullproof-poly (FRI / transparent polynomial commitment verifier)"
  - "crates/nullproof-lookup (LogUp multiplicity & byte-table soundness)"
  - "crates/nullproof-transcript (domain-separated Fiat-Shamir sponge)"
summary: "Six-week manual cryptographic review and machine-checked soundness audit of field limb reductions, lookup multiplicity accumulators and Fiat-Shamir transcript binding."
counts:
  critical: 0
  high: 0
  medium: 1
  low: 2
  informational: 3
findings:
  - code: "KFV-01"
    severity: "Medium"
    title: "Explicit canonical check needed on raw transcript challenge deserialization in batch verifier"
    module: "nullproof-transcript/src/sponge.rs"
    status: "Formally Proved"
    fixCommit: "a209d4f1"
  - code: "KFV-02"
    severity: "Low"
    title: "Redundant limb carry mask in 4×64-bit Montgomery subtraction path"
    module: "nullproof-field/src/limbs.rs"
    status: "Resolved"
    fixCommit: "b71e30c8"
  - code: "KFV-03"
    severity: "Low"
    title: "Enforce non-empty public-input domain prefix on standalone custom circuits"
    module: "nullproof-poly/src/verifier.rs"
    status: "Resolved"
    fixCommit: "d94c12a0"
  - code: "KFV-04"
    severity: "Informational"
    title: "Document LogUp denominator non-zero probability bound (2^-126) in inline spec comments"
    module: "nullproof-lookup/src/logup.rs"
    status: "Acknowledged"
    fixCommit: "e18b55d3"
order: 1
---

Three senior cryptographers at Kestrel Formal Verification Labs audited `nullproof-field`, `nullproof-poly`, `nullproof-lookup` and `nullproof-transcript` across commit `8f3a91c4e7b2`. Alongside manual line-by-line review of under-constrained gate surfaces, Kestrel wrote machine-checked equivalence proofs confirming that every limb reduction rejects non-canonical representations $\ge p$ prior to Fiat-Shamir absorption.
