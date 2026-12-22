---
name: "Cross-Chain Light-Client Header Proof"
code: "NP-CIR-03"
category: "Consensus"
arithmetization: "Plonkish + Non-Native Curve Limb Tables"
constraints: 524288
proofSizeKb: 12.1
proveTimeSec: 1.16
verifyTimeMs: 2.1
peakRamGb: 4.2
auditStatus: "Audited"
auditId: "2026-q3-rollup-recursion-circuits"
summary: "Verifies validator committee rotations, block header hash chains and ≥2/3 stake-weighted quorum finality inside a succinct proof with zero multisig trust."
publicInputs:
  - "trusted_checkpoint_hash: [u8; 32] — prior finalized validator committee digest"
  - "target_header_hash: [u8; 32] — newly finalized remote block header hash"
  - "next_committee_hash: [u8; 32] — rotated validator set commitment (if epoch boundary)"
  - "min_quorum_bps: u32 — consensus stake threshold (default 6667 bps)"
privateWitness:
  - "validator_pubkeys[M] & stake_weights[M]: full committee roster opening"
  - "participation_bitmap: bitmask of validators signing target_header_hash"
  - "aggregated_quorum_signature: curve points and non-native field quotients"
sdkSnippet: |
  import { verifyStateReceipt } from '@nullproof/sdk';

  const headerValid = await verifyStateReceipt({
    circuit: 'cross-chain-header-proof',
    expectedRoot: targetBlockHeaderHash,
    receiptBytes: bridgePacket.zkReceipt,
  });
featured: true
order: 3
---

## Circuit architecture

Multisig cross-domain bridges concentrate systemic risk in a handful of hot keys. `cross-chain-header-proof` (`NP-CIR-03`) replaces human signers with direct cryptographic verification of the source ledger's consensus rules.

Given a known `trusted_checkpoint_hash` and a candidate `target_header_hash`, the circuit opens the full validator set commitment, sums the stake weight of all active signers flagged in `participation_bitmap`, verifies their aggregated signature over the canonical block header digest using non-native finite-field limb arithmetic, and asserts that signed stake strictly exceeds `min_quorum_bps` ($\ge 2/3 + 1$).

## Gate budget breakdown

| Sub-circuit Stage | Gate Count | Share | Notes |
| --- | --- | --- | --- |
| Non-native elliptic curve pairing / mul | 319,488 | 60.9% | 4 × 68-bit CRT limb reduction |
| Validator roster Merkle opening | 118,784 | 22.7% | Up to 512 active validators |
| Stake weight accumulation & threshold gate | 53,248 | 10.2% | Overflow-checked 128-bit sum |
| Header canonical RLP / byte hashing | 32,768 | 6.2% | Byte-aligned lookup compression |
