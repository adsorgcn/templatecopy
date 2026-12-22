---
title: "Zero-Dependency Rust & WebAssembly Light Verifier SDK"
firm: "Cairn Security Research"
date: 2025-12-09
commitHash: "72a0f8d31b6e"
protocolVersion: "1.0.4"
scope:
  - "packages/sdk (@nullproof/sdk TypeScript receipt parser & RPC client)"
  - "crates/nullproof-verifier-wasm (no_std constant-time WebAssembly verifier)"
  - "circuits/nullifier-membership-claim (NP-CIR-05 client-side prover)"
summary: "Constant-time execution analysis, malformed receipt fuzzing and browser WASM linear-memory boundary audit for light-client verifiers."
counts:
  critical: 0
  high: 0
  medium: 0
  low: 2
  informational: 3
findings:
  - code: "CSR-01"
    severity: "Low"
    title: "Reject trailing padding bytes after fixed 11.8 kB receipt envelope"
    module: "nullproof-verifier-wasm/src/envelope.rs"
    status: "Resolved"
    fixCommit: "81b4c903"
  - code: "CSR-02"
    severity: "Low"
    title: "Clear temporary WASM linear-memory scratch slice after client-side nullifier proving"
    module: "packages/sdk/src/wasm.ts"
    status: "Resolved"
    fixCommit: "95e2d04a"
order: 4
---

Cairn Security Research audited the `no_std` Rust and WebAssembly light verifier alongside the `@nullproof/sdk` client package. Over 120 million mutated receipt envelopes were fed into the WASM parser with zero panics, out-of-bounds reads or timing side-channels.
