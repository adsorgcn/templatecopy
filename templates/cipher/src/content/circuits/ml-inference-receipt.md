---
name: "Quantized INT8 ML Inference Receipt"
code: "NP-CIR-04"
category: "Compute"
arithmetization: "Plonkish + LogUp Non-Linearity Tables"
constraints: 2097152
proofSizeKb: 12.4
proveTimeSec: 2.38
verifyTimeMs: 2.3
peakRamGb: 11.2
auditStatus: "Audited"
auditId: "2026-q4-arithmetization-core"
summary: "Attests that a committed INT8 quantized neural model produced exact deterministic classification or scoring logits on a signed input without revealing model weights."
publicInputs:
  - "model_weights_commitment: [u8; 32] — Merkle commitment to quantized weight tensors"
  - "input_feature_digest: [u8; 32] — SHA-256 commitment to normalized input vector"
  - "output_logits_commitment: [u8; 32] — digest or clear fixed-point output scores"
  - "quant_scale_spec: u32 — deterministic fixed-point shift & rounding mode"
privateWitness:
  - "weight_tensors & bias_vectors: committed INT8 / INT32 model parameters"
  - "layer_activations: intermediate matrix-multiply accumulators and reminders"
  - "non_linear_lookups: LogUp multiplicity witnesses for ReLU / GELU / Softmax"
sdkSnippet: |
  import { ProverClient } from '@nullproof/sdk';

  const prover = new ProverClient({ endpoint: 'https://prover.example.org' });
  const inferenceReceipt = await prover.proveCircuit('ml-inference-receipt', {
    publicInputs: {
      modelWeightsCommitment: '0x9f04c2e17b38d0a54f1c92e6b03d81a47e5c29f01b6a84d3e7c05f19a2b46d80',
      quantScaleSpec: 0x0810,
    },
    witnessBatch: quantizedActivations,
  });
featured: true
order: 4
---

## Circuit architecture

Floating-point IEEE-754 hardware execution is non-associative across GPU vendors, making raw float models impossible to verify deterministically. `ml-inference-receipt` (`NP-CIR-04`) enforces strict **INT8 weight / INT32 accumulator** fixed-point arithmetic paired with logarithmic derivative lookup arguments (`LogUp`) for non-linear activation layers.

Matrix multiplications ($Y = W \cdot X + B$) are verified in $O(n^2)$ constraints instead of $O(n^3)$ via Freivalds random linear projection derived from the Fiat-Shamir transcript challenge, while division-by-scale and piecewise non-linearities (`ReLU`, quantized `GELU`) execute in single-row lookup gates.

## Gate budget breakdown

| Sub-circuit Stage | Gate Count | Share | Notes |
| --- | --- | --- | --- |
| Freivalds verified INT8×INT8 matmul checks | 1,179,648 | 56.3% | Transcript-challenged inner products |
| LogUp activation & requantization shifts | 524,288 | 25.0% | 16-bit signed saturation lookup |
| Weight tensor polynomial commitment opening | 311,296 | 14.8% | Zero leakage of private weights |
| Input / output digest binding | 81,920 | 3.9% | Canonical byte packing |
