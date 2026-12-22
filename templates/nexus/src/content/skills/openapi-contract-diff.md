---
title: "OpenAPI Contract Diff"
summary: "Compares candidate OpenAPI 3.1 schemas against pinned staging baselines to catch unversioned breaking response and parameter mutations."
kind: "MCP Server"
category: "API & Protocols"
tier: "Free"
version: "1.5.0"
tokens: 410
sha256: "3c9f61e2a7d084b51234567890abcdef1234567890abcdef1234567890ab44f0"
publisher: "Wireframe Protocol Lab"
verifiedPublisher: true
heroFeatured: false
featuredOrder: 7
updated: "2026-11-19"
toolName: "diff_openapi_contract"
capabilities:
  filesystem: "read-only"
  network: "allowlist"
  networkHosts: ["specs.example.org"]
  secrets: []
inputParams:
  - name: "candidateSpec"
    type: "string"
    required: true
    description: "Workspace path to the modified OpenAPI 3.1 YAML or JSON specification."
  - name: "baselineSource"
    type: "string"
    required: true
    description: "Local baseline path or pinned specs.example.org schema URI."
sampleArgs:
  candidateSpec: "api/openapi.v2.yaml"
  baselineSource: "https://specs.example.org/baselines/v2.json"
trace:
  trigger:
    prompt: "Check api/openapi.v2.yaml for breaking consumer changes against baseline."
    matchedRule: "openapi_breaking_diff_mcp"
    latencyMs: 13
  toolCall:
    callId: "call_3c9f_07"
    latencyMs: 45
    payload:
      tool: "diff_openapi_contract"
      comparedOperations: 34
      baselineHost: "specs.example.org"
  verdict:
    status: "WARN_GUARDED"
    latencyMs: 8
    output:
      breakingChanges: 1
      detail: "POST /v2/webhooks narrowed status enum (removed 'queued')"
      additiveChanges: 3
prompts:
  - "Diff api/openapi.v2.yaml against our baseline contract and flag any narrowed enum or newly required request field."
  - "Verify whether making pageToken nullable in GET /v2/events breaks backward compatibility for typed SDK clients."
affiliatePartnerId: "relayedge"
---

## Covariant and contravariant API checking for coding agents

Removing an optional request property looks harmless in a diff, while adding a new enum variant to a response payload silently breaks strict client deserializers. **OpenAPI Contract Diff** applies direction-aware subtyping rules—contravariant on request inputs, covariant on response outputs—and returns structured breaking-change diagnostics.

## Security & egress controls

Network egress is optional and pinned exclusively to `specs.example.org` (or your self-hosted schema mirror configured in your MCP host). Local-to-local file comparisons require zero network traffic.
