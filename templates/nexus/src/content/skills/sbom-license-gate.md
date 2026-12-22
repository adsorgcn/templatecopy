---
title: "SBOM License Gate"
summary: "Generates CycloneDX dependency graphs from lockfiles and cross-checks transitive license compatibility and signed security advisories."
kind: "MCP Server"
category: "Security & Supply Chain"
tier: "Pro"
version: "1.9.2"
tokens: 430
sha256: "1f7a39e5b2c840d61234567890abcdef1234567890abcdef1234567890ef12d7"
publisher: "Bastion Supply Chain"
verifiedPublisher: true
heroFeatured: false
featuredOrder: 9
updated: "2026-12-06"
toolName: "evaluate_sbom_policy"
capabilities:
  filesystem: "read-only"
  network: "allowlist"
  networkHosts: ["advisories.example.org"]
  secrets: []
inputParams:
  - name: "lockfilePath"
    type: "string"
    required: true
    description: "Workspace lockfile (package-lock.json, pnpm-lock.yaml, Cargo.lock or uv.lock)."
  - name: "policyProfile"
    type: "string"
    required: true
    description: "SPDX license policy template applied to production dependencies."
    enumValues: ["permissive-only", "weak-copyleft-allowed", "internal-saas"]
sampleArgs:
  lockfilePath: "./package-lock.json"
  policyProfile: "permissive-only"
trace:
  trigger:
    prompt: "Check package-lock.json against our permissive-only SPDX policy before release."
    matchedRule: "cyclonedx_sbom_policy_mcp"
    latencyMs: 13
  toolCall:
    callId: "call_1f7a_09"
    latencyMs: 51
    payload:
      tool: "evaluate_sbom_policy"
      lockfilePath: "./package-lock.json"
      productionPackages: 64
      advisoryMirror: "advisories.example.org"
  verdict:
    status: "PASS"
    latencyMs: 9
    output:
      copyleftViolations: 0
      knownAdvisories: 0
      spdxExpressionsResolved: "64/64"
prompts:
  - "Generate a CycloneDX production dependency inventory and flag any non-OSI or copyleft transitive package."
  - "Explain the full dependency chain introducing any package lacking an explicit SPDX license field."
affiliatePartnerId: "ironbox"
---

## Supply-chain verification before `npm install` hits production

Agents adding convenience libraries rarely inspect four levels of transitive licenses or unmaintained sub-dependencies. **SBOM License Gate** parses lockfiles directly without executing lifecycle scripts, resolves full SPDX license expressions, and queries pinned advisory snapshots on `advisories.example.org`.

## Enterprise audit artifacts

Outputs deterministic CycloneDX 1.6 JSON and human-readable dependency ancestry paths suitable for compliance review queues.
