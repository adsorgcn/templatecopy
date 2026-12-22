---
title: "Release Auditor"
summary: "Deterministic pre-publish workflow verifying semver bump discipline, changelog coverage, license headers and signed tarball provenance."
kind: "Workflow"
category: "CI & Release"
tier: "Pro"
version: "1.8.0"
tokens: 440
sha256: "7c2a91f48e30d5b61a92c4e708b3d1f5a6c7e8d90123456789abcdef012399c4"
publisher: "Foundry Release Guild"
verifiedPublisher: true
heroFeatured: true
featuredOrder: 3
updated: "2026-12-05"
toolName: "verify_release_provenance"
capabilities:
  filesystem: "read-only"
  network: "allowlist"
  networkHosts: ["registry.example.org"]
  secrets: ["RELEASE_ATTEST_PUBLIC_KEY"]
inputParams:
  - name: "packageManifest"
    type: "string"
    required: true
    description: "Path to package.json, Cargo.toml or pyproject.toml being released."
  - name: "proposedTag"
    type: "string"
    required: true
    description: "Candidate git tag in strict vMAJOR.MINOR.PATCH semver format."
  - name: "verifyRemoteTag"
    type: "boolean"
    required: false
    description: "Check published version history on the pinned package registry allowlist."
sampleArgs:
  packageManifest: "./package.json"
  proposedTag: "v2.4.0"
  verifyRemoteTag: true
trace:
  trigger:
    prompt: "Run pre-publish release audit for v2.4.0 against our public export diff."
    matchedRule: "release_gate_workflow (pinned egress: registry.example.org)"
    latencyMs: 15
  toolCall:
    callId: "call_7c2a_03"
    latencyMs: 49
    payload:
      tool: "verify_release_provenance"
      proposedTag: "v2.4.0"
      previousPublished: "v2.3.2"
      publicApiAdditions: 2
      breakingRemovals: 0
  verdict:
    status: "PASS"
    latencyMs: 11
    output:
      semverVerdict: "MINOR bump matches 2 additive exports and 0 breaking changes"
      changelogSectionFound: true
      packedFilesCount: 19
      leakedDotfiles: 0
prompts:
  - "Audit our release candidate v2.4.0 to confirm semver alignment, CHANGELOG.md entry, and clean tarball contents."
  - "Dry-run npm pack file inclusion and fail if any .env, fixture secret or unminified map is bundled."
  - "Generate a deterministic provenance summary comparing v2.3.2 and HEAD."
affiliatePartnerId: "relayedge"
---

## Stop accidental breaking patch releases

Human maintainers and autonomous agents alike frequently bump a patch version while renaming an exported TypeScript option or bundling a local scratch file into the release tarball. **Release Auditor** sequences a four-stage deterministic workflow that refuses to sign off until the public API diff, changelog entry, and packed file manifest agree.

## Four-stage deterministic pipeline

1. **Export surface diffing**: Compares exported types and CLI flags against the last published tag on `registry.example.org`.
2. **Tarball hygiene inspection**: Simulates archive packing in memory and rejects `.env*`, test snapshots, private keys, or missing `LICENSE` files.
3. **Changelog & tag parity**: Confirms `CHANGELOG.md` documents the exact version string and ISO release date.
4. **Provenance digest output**: Emits a reproducible SHA-256 attestation block ready for CI release notes.

## Explicit network allowlist

Unlike air-gapped skills, Release Auditor declares `network: allowlist` pinned strictly to `registry.example.org` so it can query previously published version metadata without granting arbitrary outbound HTTP access.
