---
title: "AST Deadcode Reaper"
summary: "Exposes workspace symbol-graph reachability queries over TypeScript and Python projects so agents prune unused exports with zero false positives."
kind: "MCP Server"
category: "Refactoring & AST"
tier: "Free"
version: "1.6.4"
tokens: 360
sha256: "5e1a83c7d29f40b6e81234567890abcdef1234567890abcdef1234567890a7c1"
publisher: "Lattice Static Analysis"
verifiedPublisher: true
heroFeatured: false
featuredOrder: 5
updated: "2026-11-22"
toolName: "query_unreachable_exports"
capabilities:
  filesystem: "read-only"
  network: "none"
  networkHosts: []
  secrets: []
inputParams:
  - name: "entryGlobs"
    type: "array"
    required: true
    description: "Root entrypoints (pages, CLI binaries, package exports) treated as live roots."
  - name: "includeDynamicImports"
    type: "boolean"
    required: false
    description: "Trace lazy import() expressions and framework route conventions."
sampleArgs:
  entryGlobs: ["src/pages/**/*", "bin/*.mjs"]
  includeDynamicImports: true
trace:
  trigger:
    prompt: "Find dead TypeScript exports not reachable from src/pages or bin."
    matchedRule: "symbol_reachability_mcp"
    latencyMs: 11
  toolCall:
    callId: "call_5e1a_05"
    latencyMs: 42
    payload:
      tool: "query_unreachable_exports"
      parsedModules: 148
      liveRoots: 24
  verdict:
    status: "PATCH_READY"
    latencyMs: 8
    output:
      unusedExportsFound: 7
      orphanFilesFound: 2
      dynamicImportCollisions: 0
prompts:
  - "List all exported functions in src/lib/ with zero inbound call sites across pages and tests."
  - "Verify whether removing LegacyFormatter breaks any dynamic import() or package.json export map."
---

## Graph reachability instead of grep heuristics

Plain text search misses re-exported barrel symbols, marks unused internal cycles as alive, and accidentally deletes framework lifecycle hooks. **AST Deadcode Reaper** builds an in-memory import and symbol reference graph from your declared entrypoints (`package.json#exports`, route folders, and test runners) and returns exact file/line coordinates of unreachable declarations.

## Key capabilities

- **Cycle-aware mark-and-sweep**: Detects mutually recursive helper modules that have zero live callers from application roots.
- **Barrel export pruning**: Distinguishes public library entrypoints from internal index re-exports.
- **Air-gapped execution**: Runs strictly read-only on local source trees with zero external network permissions.
