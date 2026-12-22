---
title: "Deterministic Tool Schemas Beat Clever Prompts"
description: "How constrained JSON Schema enums, structured error codes and dry-run trace fixtures eliminate multi-turn tool retry loops."
date: "2026-11-18"
author: "nadia-okafor"
tags: ["JSON Schema", "Determinism", "Tool Contracts"]
diagram: "schema"
featured: false
draft: false
---

When an agent fumbles a tool call three times in a row, tool authors usually reach for longer prompt instructions. In almost every submission we review at {{site.name}}, the real culprit is a permissive `inputSchema` that accepts `"type": "string"` where only three valid modes exist, paired with unstructured string error messages when validation fails.

## Replace free-text parameters with closed enums

Compare an unconstrained parameter against a self-documenting schema contract:

```json
{
  "type": "object",
  "additionalProperties": false,
  "required": ["dialect", "migrationPath"],
  "properties": {
    "dialect": {
      "type": "string",
      "enum": ["postgres-17", "sqlite-3"],
      "description": "SQL engine grammar used for lock analysis."
    },
    "migrationPath": {
      "type": "string",
      "description": "Workspace-relative path to the .sql file."
    }
  }
}
```

Setting `"additionalProperties": false` and enumerating exact dialect identifiers stops hallucinated flags (`"postgres"`, `"pg17"`, `"postgresql"`) on the very first turn—without spending extra prose tokens explaining valid spellings.

## Return actionable remediation in structured verdicts

When a check blocks an unsafe action, returning `Error: unsafe migration` forces the coding agent to guess why. Returning a deterministic three-field verdict (`status`, `blockingStatement`, `remediation`) lets the agent repair the code in one edit:

- **`PASS`**: Invariant verified; proceed without further tool calls.
- **`WARN_GUARDED`**: Policy threshold tripped; follow the attached `remediation` recipe.
- **`PATCH_READY`**: Exact token or AST replacement computed and ready to apply.

Every package published on {{site.name}} ships a recorded 3-step `trigger -> tool_call -> structured_verdict` fixture so developers can inspect real wire behavior before installing anything.
