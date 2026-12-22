---
title: "Flaky Test Bisector"
summary: "Replays intermittent test failures under deterministic clock, PRNG and execution-order permutations to isolate shared state leaks."
kind: "Workflow"
category: "Testing & QA"
tier: "Pro"
version: "2.0.1"
tokens: 470
sha256: "8a3d72b9c4e150f678901234567890abcdef1234567890abcdef12345678b2e9"
publisher: "Foundry Release Guild"
verifiedPublisher: true
heroFeatured: false
featuredOrder: 6
updated: "2026-12-01"
toolName: "bisect_test_non_determinism"
capabilities:
  filesystem: "workspace-write"
  network: "none"
  networkHosts: []
  secrets: []
inputParams:
  - name: "testTarget"
    type: "string"
    required: true
    description: "Path or pattern of the intermittently failing test suite."
  - name: "trials"
    type: "integer"
    required: true
    description: "Number of shuffled seed permutations to run during binary isolation."
  - name: "freezeTimezone"
    type: "string"
    required: false
    description: "IANA timezone offset injected to expose UTC midnight boundary bugs."
sampleArgs:
  testTarget: "test/billing-cycle.spec.ts"
  trials: 16
  freezeTimezone: "Pacific/Kiritimati"
trace:
  trigger:
    prompt: "Isolate why test/billing-cycle.spec.ts fails every fifth CI run."
    matchedRule: "deterministic_flake_bisect"
    latencyMs: 14
  toolCall:
    callId: "call_8a3d_06"
    latencyMs: 63
    payload:
      tool: "bisect_test_non_determinism"
      testTarget: "test/billing-cycle.spec.ts"
      trials: 16
      ReproductionRate: "16/16 under TZ=UTC+14"
  verdict:
    status: "PATCH_READY"
    latencyMs: 10
    output:
      rootCause: "Shared module-level cache survives when invoice-proration.spec.ts runs first"
      minimalPair: ["invoice-proration.spec.ts", "billing-cycle.spec.ts"]
      clockSensitivity: "Fails when local date leads UTC date"
prompts:
  - "Bisect the minimal pair of test files that causes billing-cycle.spec.ts to fail when run in random order."
  - "Audit our test suite under UTC-11 and UTC+14 clock boundaries to uncover date-truncation flakes."
---

## Turn 1-in-30 CI flakes into 100% reproducible minimal pairs

Agents waste thousands of tokens adding arbitrary `sleep(250)` calls when they cannot reproduce a race condition or polluted module singleton. **Flaky Test Bisector** enforces a disciplined delta-debugging protocol: first sweeping timezone and seeded PRNG boundaries, then binary-searching the preceding test execution order until a two-file minimal reproduction fails 10 out of 10 times.

## What the workflow automates

1. **Order-dependency delta debugging**: Halves the preceding test list iteratively until the exact state-polluting test is pinpointed.
2. **Clock & boundary injection**: Replays suites across leap-day, DST transition, and `UTC+14`/`UTC-11` offsets.
3. **Teardown verification**: Confirms the proposed fix passes 32 consecutive shuffled runs before concluding.
