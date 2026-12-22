---
name: "Private Balance Solvency Attestation"
code: "NP-CIR-02"
category: "Privacy"
arithmetization: "Plonkish + Pedersen Sum Tree"
constraints: 262144
proofSizeKb: 11.4
proveTimeSec: 0.76
verifyTimeMs: 1.7
peakRamGb: 2.8
auditStatus: "Formally Verified"
auditId: "2026-q4-arithmetization-core"
summary: "Proves non-negative customer liabilities and ≥100% reserve coverage across blinded Merkle-sum leaves without disclosing individual balances or account count."
publicInputs:
  - "liabilities_merkle_root: [u8; 32] — root of the blinded Merkle-sum tree"
  - "committed_reserves_hash: [u8; 32] — Pedersen commitment to audited reserve vault"
  - "min_collateral_ratio_bps: u32 — enforced basis-point floor (e.g. 10000 = 100.00%)"
  - "snapshot_timestamp: u64 — canonical UTC epoch second of snapshot"
privateWitness:
  - "account_leaves[N]: (account_salted_id, balance_u64, blinding_factor_fr)"
  - "sum_tree_nodes: intermediate homomorphic balance commitments"
  - "reserve_opening: (total_reserves_u128, vault_blinding_factor_fr)"
sdkSnippet: |
  import { ProverClient, verifyInclusionLeaf } from '@nullproof/sdk';

  const prover = new ProverClient({ endpoint: 'https://prover.example.org' });
  const solvency = await prover.proveCircuit('private-balance-attestation', {
    publicInputs: {
      minCollateralRatioBps: 10500,
      snapshotTimestamp: 1797950400,
    },
    witnessBatch: blindedAccountTree,
  });

  // Individual depositors verify their own leaf in 0.4 ms locally:
  const included = await verifyInclusionLeaf(solvency.receipt, userLeafProof);
featured: true
order: 2
---

## Circuit architecture

`private-balance-attestation` (`NP-CIR-02`) eliminates the false choice between public ledger transparency and customer financial privacy. Custodians, exchanges and clearing desks commit all user liabilities into a **Blinded Merkle-Sum Tree** where every internal node carries both a collision-resistant hash digest and an additively homomorphic Pedersen commitment to the sum of its subtree balances.

A malicious prover attempting to insert a negative balance leaf to artificially deflate total liabilities is blocked at every tree level: each leaf and intermediate sum passes through a mandatory `64-bit` unsigned range decomposition (`4 × 16-bit` lookup gates) before parent hashing.

## Gate budget breakdown

| Sub-circuit Stage | Gate Count | Share | Security Guarantee |
| --- | --- | --- | --- |
| Blinded Merkle-Sum node folding | 139,264 | 53.1% | Collision & sum conservation |
| 64-bit non-negative balance range checks | 73,728 | 28.1% | Blocks negative-balance underflow |
| Reserve-to-liability ratio inequality | 32,768 | 12.5% | Enforces `reserves * 10000 >= liabilities * bps` |
| Salted user leaf inclusion binding | 16,384 | 6.3% | Zero leakage of sibling balances |

## Client-side depositor verification

Every depositor receives a `960-byte` inclusion witness containing only their own salted leaf and the blinded sibling commitments along their branch to `liabilities_merkle_root`. Depositors verify inclusion locally inside a browser tab without learning any other customer's balance or total account cardinality.
