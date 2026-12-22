---
title: "Eliminating Canonical Aliasing Bugs in Finite-Field Verifiers"
subtitle: "Why unreduced limb encodings break nullifier uniqueness."
description: "A walkthrough of prime-modulus aliasing vulnerabilities in zero-knowledge verifiers and how Nullproof enforces canonical deserialization before transcript hashing."
date: 2026-09-14
author: nadia-vermeer
paperId: "NP-NOTE-009"
tags: ["formal-verification", "finite-fields", "security"]
plate: "hypercube"
readout: "STRICT x < p ENFORCED AT BYTE INGRESS"
featured: false
draft: false
---

## Two byte strings, one field element

Suppose a prime scalar field operates modulo $p < 2^{256}$, and a smart-contract or WASM verifier deserializes a 32-byte public nullifier $n$ by reducing it modulo $p$ (`n_fr = uint256(bytes) % p`) while storing the raw 32-byte string `bytes` in its spent-nullifier set.

An attacker who validly proves an action with canonical nullifier $n < 2^{256} - p$ can replay the **exact same zero-knowledge proof** a second time by submitting raw public input $n' = n + p < 2^{256}$:

- Inside the verifier's field arithmetic, $n' \equiv n \pmod p$, so every polynomial opening passes;
- Outside in the application's byte-keyed map, `bytes(n') != bytes(n)`, bypassing double-spend or double-vote detection!

## Rejecting non-canonical encodings at the boundary

In `{{site.sdkPackage}}` and `nullproof-verifier`, modular reduction on deserialization is forbidden by type visibility. The sole public constructor `Scalar::from_canonical_be_bytes` performs a constant-time borrow subtraction against $p$ and aborts verification immediately if the input is $\ge p$:

```rust
pub fn from_canonical_be_bytes(bytes: &[u8; 32]) -> CtOption<Scalar> {
    let limbs = decode_u64x4_be(bytes);
    // Constant-time subtraction limbs - MODULUS_P; valid iff borrow == 1
    let (_, borrow) = sbb4(limbs, MODULUS_P);
    let is_canonical = Choice::from((borrow & 1) as u8);
    CtOption::new(Scalar::from_raw_unchecked(limbs), is_canonical)
}
```

## Formal checklist for custom circuit authors

| Boundary Surface | Dangerous Pattern | {{site.name}} Enforced Rule |
| --- | --- | --- |
| Public input parsing | `uint256 % p` silent wrap | Hard reject if `input >= p` |
| Envelope framing | Ignoring trailing bytes past 11.8 kB | Exact length equality check (`CSR-01`) |
| Fiat-Shamir sponge | Absorbing variable-length slices unprefixed | Domain tag + fixed byte-length header (`KFV-03`) |
| Curve points | Accepting unreduced $(x, y)$ coordinates | Cofactor check + canonical coordinate check |
