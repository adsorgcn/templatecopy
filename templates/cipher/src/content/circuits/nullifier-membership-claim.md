---
name: "Nullifier Membership & Claim Proof"
code: "NP-CIR-05"
category: "Privacy"
arithmetization: "Plonkish + Algebraic Sponge Hash"
constraints: 131072
proofSizeKb: 11.2
proveTimeSec: 0.44
verifyTimeMs: 1.5
peakRamGb: 1.6
auditStatus: "Formally Verified"
auditId: "2025-q4-sdk-verifier-wasm"
summary: "Proves membership in a depth-32 allowlist or governance registry and derives a deterministic one-time nullifier without linking the caller to their leaf index."
publicInputs:
  - "registry_merkle_root: [u8; 32] — public root of up to 4.29B eligible commitments"
  - "external_scope_id: [u8; 32] — proposal, epoch or claim campaign identifier"
  - "nullifier_hash: [u8; 32] — deterministic tag preventing double-actions"
  - "signal_digest: [u8; 32] — bound vote choice or destination address"
privateWitness:
  - "identity_trapdoor & identity_nullifier_secret: 254-bit private scalars"
  - "merkle_path_elements[32] & path_indices[32]: binary branch witnesses"
sdkSnippet: |
  import { proveLocalWasm } from '@nullproof/sdk/wasm';

  // Small enough (131K gates) to prove directly inside a client browser in <1.8s:
  const claim = await proveLocalWasm('nullifier-membership-claim', {
    registryMerkleRoot: rootHex,
    externalScopeId: proposalIdHex,
    signalDigest: voteChoiceDigest,
    secretMaterial: localIdentityKey,
  });
featured: false
order: 5
---

## Circuit architecture

`nullifier-membership-claim` (`NP-CIR-05`) is engineered specifically for client-side proving in browsers and mobile enclaves. At `131,072` gates and `1.6 GB` peak native RAM (under `380 MB` in streamed WASM mode), participants generate anonymous voting, credential or distribution claims locally without entrusting their identity secret to any remote prover server.

The circuit binds `signal_digest` directly into the witness constraints so front-running relays cannot substitute a recipient address or alter a ballot in transit without invalidating the proof.
