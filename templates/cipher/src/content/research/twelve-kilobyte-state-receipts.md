---
title: "Packing 4,096 State Transitions into an 11.8 kB Constant-Size Receipt"
subtitle: "Binary folding trees and zero-overhead public input accumulation."
description: "How Nullproof folds parallel GPU sub-batch proofs into a single 11.8 kB transparent settlement receipt verified in 1.9 milliseconds regardless of batch size."
date: 2026-12-04
author: maren-solberg
paperId: "NP-NOTE-014"
tags: ["recursion", "state-proofs", "polynomial-commitments"]
plate: "sphere"
readout: "11.8 KB CONSTANT O(1) RECEIPT · 1.9 MS VERIFY"
featured: true
draft: false
---

## Why monolithic batch circuits stall past 512 operations

When a zero-knowledge rollup proves $N$ state transitions inside a single flat arithmetic trace, peak prover memory and Number-Theoretic Transform (NTT) latency scale super-linearly as $O(N \log N)$. Doubling a monolithic circuit from `1,024` to `2,048` transfers forces an entire multi-gigabyte polynomial domain onto a single device, wasting horizontal GPU parallelism and pushing tail latency above `12 seconds`.

{{site.name}} replaces flat batch traces with a **2-ary Recursive Folding Tree**:

1. **Leaf workers (`64` transitions each)** — parallel GPU workers prove independent 64-operation slices over compact $2^{16}$-row domains that fit comfortably inside L2 device cache.
2. **Binary folding nodes** — each internal node verifies two sibling proofs $(P_L, P_R)$, asserts `P_L.next_root == P_R.prev_root`, accumulates `P_L.fees + P_R.fees`, and pins both child verification-key digests against the canonical registry root.
3. **Final settlement compression** — the apex folding proof emits a constant-size `11.8 kB` receipt binding `(genesis_prev_root, apex_next_root, da_digest, epoch_id)`.

## Measured receipt footprint across batch sizes

Because the base settlement contract verifies only the apex receipt, calldata size and verification CPU time remain invariant from `64` up to `4,096` transitions:

| Batch Operations | Leaf Workers | Wall-Clock Prove (8× GPU) | Receipt Bytes | Verifier CPU Time |
| --- | --- | --- | --- | --- |
| 64 ops | 1 | 0.67 s | 12,083 B (11.8 kB) | 1.88 ms |
| 256 ops | 4 | 0.82 s | 12,083 B (11.8 kB) | 1.89 ms |
| 1,024 ops | 16 | 1.42 s | 12,083 B (11.8 kB) | 1.90 ms |
| 4,096 ops | 64 | 3.81 s | 12,083 B (11.8 kB) | 1.91 ms |

## Pinning verification keys against substitution attacks

A classic soundness pitfall in recursive proof trees occurs when an internal folding circuit checks a valid proof generated against an attacker-chosen leaf circuit. In `{{site.cliBinary}}` v1.3+, every recursive node enforces a membership check on `child_vk_digest` against an immutable Merkle root of allowed circuit keys:

```rust
pub fn enforce_child_vk_pin<F: PrimeField>(
    cs: &mut ConstraintSystem<F>,
    child_vk_digest: AllocatedDigest<F>,
    allowed_vk_tree_root: PublicInputDigest<F>,
    merkle_witness: &[AllocatedDigest<F>; 4],
) -> Result<(), SynthesisError> {
    let computed = fold_merkle_branch(cs, &child_vk_digest, merkle_witness)?;
    cs.enforce_equal_digest(computed, allowed_vk_tree_root, "vk_registry_pin")
}
```

> Auditing note: This exact `vk_registry_pin` constraint was independently fuzz-tested across 40 million mutated folding traces during the Q3 Monolith Cryptographic Assurance review (`/audits/`).
