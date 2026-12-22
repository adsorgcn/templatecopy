---
title: "Sub-Linear Lookup Tables for Byte-Aligned SHA-256 Commitments"
subtitle: "Cutting bitwise hash constraints 6.8× with logarithmic derivatives."
description: "Replacing Boolean bit-decomposition gates with 16-bit LogUp multiplicity tables for high-throughput SHA-256 state commitments and light-client headers."
date: 2026-11-19
author: kenji-okafor
paperId: "NP-NOTE-013"
tags: ["lookups", "sha256", "arithmetization"]
plate: "merkle"
readout: "6.8× FEWER GATES PER 64-BYTE COMPRESSION BLOCK"
featured: true
draft: false
---

## Bitwise hashes inside prime finite fields

Algebraic sponge functions run rapidly inside native field arithmetic, yet external systems—browser Web Crypto verifiers, hardware security modules, TLS certificates and legacy consensus headers—speak **FIPS 180-4 SHA-256**. Expressing a single 64-byte SHA-256 compression block via naive 1-bit Boolean gates (`b * (1 - b) = 0`) consumes roughly `27,600` constraints per block because every 32-bit `Ch`, `Maj`, $\Sigma_0$, $\Sigma_1$ rotation and modular addition carry must be checked bit-by-bit.

## Logarithmic derivative lookup tables (`LogUp`)

Instead of decomposing 32-bit words into 32 individual Boolean wires, {{site.name}}'s `nullproof-lookup` crate splits words into **two 16-bit limbs** or **four 8-bit lanes** and queries precomputed static relation tables using logarithmic derivative identities:

$$\sum_{i=1}^{M} \frac{1}{\alpha - w_i} = \sum_{j=1}^{T} \frac{m_j}{\alpha - t_j}$$

Because table entries $t_j$ are fixed once per circuit verification key and witness multiplicities $m_j$ cost only a single auxiliary field column regardless of how many witness rows query the same table, proving `1,024` SHA-256 blocks pays the table commitment cost **once**.

| Arithmetization Strategy | Gates / 64-B Block | 512-Leaf Merkle Tree Gates | Prover Speedup |
| --- | --- | --- | --- |
| Naive 1-bit Boolean R1CS | 27,640 | 14,151,680 | 1.0× (baseline) |
| 4-bit spread Plonkish | 9,820 | 5,027,840 | 2.7× |
| **{{site.name}} 8/16-bit LogUp** | **4,064** | **2,080,768** | **6.8×** |

## Domain separation against length-extension collisions

Every standard circuit in `{{site.sdkPackage}}` prefixes leaf and internal node preimages with explicit domain tags (`L0:`, `NODE:`, `ROOT:`), matching the exact commitment hierarchy computed inside our browser Web Crypto verifier on `/verifier/`:

```typescript
// Browser & light-client canonical node hash
const leaf0 = await sha256Hex(`${domainTag}:L0:${canonicalPayload}`);
const branch01 = await sha256Hex(`NODE:${leaf0}:${leaf1}`);
const merkleRoot = await sha256Hex(`ROOT:${branch01}:${branch23}`);
```

Separating leaf and internal prefixes prevents second-preimage attacks where an adversary submits a 64-byte leaf formatted identically to concatenated child hashes.
