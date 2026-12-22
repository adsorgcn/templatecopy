---
title: "Monorepo Cache Doctor"
summary: "Hashes task input globs, environment pass-through lists and output artifacts to diagnose unexpected incremental build cache misses."
kind: "Workflow"
category: "CI & Release"
tier: "Free"
version: "1.1.5"
tokens: 345
sha256: "0b5e92c4d8a163f71234567890abcdef1234567890abcdef1234567890ab63e5"
publisher: "Lattice Static Analysis"
verifiedPublisher: true
heroFeatured: false
featuredOrder: 10
updated: "2026-11-25"
toolName: "diagnose_task_cache_drift"
capabilities:
  filesystem: "read-only"
  network: "none"
  networkHosts: []
  secrets: []
inputParams:
  - name: "pipelineConfig"
    type: "string"
    required: true
    description: "Workspace task graph configuration file defining inputs, env keys and outputs."
  - name: "targetTask"
    type: "string"
    required: true
    description: "Package and task identifier experiencing unexpected cache invalidation."
sampleArgs:
  pipelineConfig: "./workspace-tasks.json"
  targetTask: "@acme/ui#build"
trace:
  trigger:
    prompt: "Why does @acme/ui#build miss the remote build cache on every CI commit?"
    matchedRule: "monorepo_cache_hash_diff"
    latencyMs: 9
  toolCall:
    callId: "call_0b5e_10"
    latencyMs: 31
    payload:
      tool: "diagnose_task_cache_drift"
      targetTask: "@acme/ui#build"
      hashedInputFiles: 214
      globalEnvKeys: 12
  verdict:
    status: "WARN_GUARDED"
    latencyMs: 7
    output:
      invalidatingFactor: "Wildcard CI_* env pass-through hashes CI_COMMIT_SHA into every build"
      estimatedCacheHitGain: "+78% hit rate after scoping env allowlist"
prompts:
  - "Inspect our monorepo task graph for wildcard environment variables or timestamps busting incremental build caches."
  - "Verify every cached build task declares complete output directories without overlapping sibling task outputs."
---

## Reclaim wasted CI minutes in three deterministic steps

A single leaked `GIT_COMMIT_SHA` environment wildcard or unignored `.log` file inside a package root silently drops monorepo cache hit rates to zero. **Monorepo Cache Doctor** compares consecutive task hash manifests offline and isolates the exact file glob or environment variable responsible for cache invalidation.
