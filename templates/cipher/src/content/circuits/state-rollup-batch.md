---
name: "State Rollup Batch"
code: "NP-CIR-01"
category: "Rollup"
arithmetization: "Plonkish + 16-bit Lookup"
constraints: 1048576
proofSizeKb: 11.8
proveTimeSec: 1.42
verifyTimeMs: 1.9
peakRamGb: 6.4
auditStatus: "Formally Verified"
auditId: "2026-q3-rollup-recursion-circuits"
summary: "Folds up to 4,096 account state transitions, EdDSA signature checks and Sparse Merkle Tree root updates into a single constant-size 11.8 kB receipt."
publicInputs:
  - "prev_state_root: [u8; 32] — prior committed Sparse Merkle Tree root"
  - "next_state_root: [u8; 32] — post-batch committed Sparse Merkle Tree root"
  - "batch_da_commitment: [u8; 32] — SHA-256 digest over canonical delta vector"
  - "epoch_id: u64 — strictly monotonic settlement sequence counter"
privateWitness:
  - "transitions[N]: sender, recipient, amount, fee, nonce, signature"
  - "merkle_siblings[N][32]: inclusion and non-inclusion authentication paths"
  - "fee_accumulator_trace: intermediate 128-bit overflow-checked running sums"
sdkSnippet: |
  import { ProverClient } from '@nullproof/sdk';

  const prover = new ProverClient({ endpoint: 'https://prover.example.org' });
  const receipt = await prover.proveCircuit('state-rollup-batch', {
    publicInputs: {
      prevStateRoot: '0x4c91e07b82d19a03f5e41c6b7720d8a93f10c2e48b75a16d9c03e4f17a28b610',
      epochId: 18420n,
    },
    witnessBatch: signedTransitions,
  });

  console.log(receipt.byteLength, receipt.nextStateRoot); // 12083, 0x8f3a91c4...
featured: true
order: 1
---

## Circuit architecture

`state-rollup-batch` (`NP-CIR-01`) is the primary high-throughput execution circuit in {{site.name}}. Rather than re-executing every account transfer on the base settlement layer, sequencers batch between `64` and `4,096` signed state transitions off-chain, prove sub-trees in parallel across worker GPUs, and fold the resulting witnesses into one constant-size `11.8 kB` receipt.

Every transition inside the batch enforces four invariant gates:

1. **Canonical field range checks** — all balances, fees and nonces are decomposed into `16-bit` lookup limbs so modular wrap-around under the prime scalar field $p$ is algebraically impossible.
2. **Signature & nonce binding** — the sender's public key authorizes `(domain_tag, epoch_id, nonce, recipient, amount, fee)` with strict `nonce_next = nonce_prev + 1` progression.
3. **Conservation of value** — $\sum \text{debits} = \sum \text{credits} + \sum \text{sequencer\_fees}$ across every sub-batch leaf before folding.
4. **Sequential root chaining** — intermediate Merkle roots chain without gaps (`leaf[i].next_root == leaf[i + 1].prev_root`), binding the entire batch from `prev_state_root` to `next_state_root`.

## Gate budget breakdown

| Sub-circuit Stage | Gate Count | Share | Lookup Tables Used |
| --- | --- | --- | --- |
| Sparse Merkle path updates (depth 32) | 589,824 | 56.2% | Byte XOR & SHA-256 round tables |
| Signature curve verification | 294,912 | 28.1% | Windowed scalar mul table |
| Balance & 128-bit overflow range gates | 114,688 | 10.9% | 16-bit unsigned limb table |
| Recursive transcript & public input binding | 49,152 | 4.8% | Fiat-Shamir sponge absorb |

## Deterministic verification

On-chain and light-client verifiers inspect only the four 32-byte public inputs (`128 bytes` total) alongside the `11.8 kB` receipt. Verification runs in constant time (`1.9 ms` in native Rust, `3.4 ms` in WebAssembly) with zero heap allocations.
