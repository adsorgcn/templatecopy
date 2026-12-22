---
name: "Aggregated EdDSA Signature Batch"
code: "NP-CIR-06"
category: "Consensus"
arithmetization: "Plonkish + Embedded Twisted Edwards Curve"
constraints: 393216
proofSizeKb: 11.6
proveTimeSec: 0.92
verifyTimeMs: 1.8
peakRamGb: 3.4
auditStatus: "Audited"
auditId: "2026-q4-arithmetization-core"
summary: "Verifies 512 independent EdDSA signatures over distinct messages in a single 11.6 kB receipt, cutting L1 signature verification calldata by 97%."
publicInputs:
  - "messages_accumulator_root: [u8; 32] — SHA-256 Merkle root over (pubkey, msg) pairs"
  - "valid_count: u32 — exact count of verified signatures in batch"
  - "domain_separator: [u8; 32] — replay-protection network & application tag"
privateWitness:
  - "signatures[512]: (R_point, s_scalar) canonical curve encodings"
  - "pubkeys[512] & message_digests[512]: leaf preimages"
sdkSnippet: |
  import { ProverClient } from '@nullproof/sdk';

  const prover = new ProverClient({ endpoint: 'https://prover.example.org' });
  const batchSig = await prover.proveCircuit('eddsa-batch-signature', {
    publicInputs: { domainSeparator: 'NP_ORACLE_ATTEST_V1' },
    witnessBatch: oracleAttestations,
  });
featured: false
order: 6
---

## Circuit architecture

Oracle networks, custody quorums and IoT telemetry gateways routinely collect hundreds of individual EdDSA signatures over distinct payloads that cannot be algebraically combined via plain Schnorr multi-signatures. `eddsa-batch-signature` (`NP-CIR-06`) verifies up to `512` distinct `(pubkey, message_digest, R, s)` tuples over an embedded twisted Edwards curve native to the {{site.name}} scalar field.

Non-canonical point encodings and small-subgroup points are rejected explicitly via cofactor-cleared curve equation checks and strict scalar bounds $0 \le s < \ell$.
