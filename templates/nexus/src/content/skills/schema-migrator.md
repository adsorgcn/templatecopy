---
title: "Schema Migrator"
summary: "Zero-lock Postgres and SQLite migration planner that parses local DDL diffs and blocks table-locking rewrites before execution."
kind: "MCP Server"
category: "Database & SQL"
tier: "Free"
version: "1.4.2"
tokens: 380
sha256: "9f4c82a1e5b07d34c189402fe7a63b12809cd4f51a2e3b67c890d1e2f3a4e81a"
publisher: "Skillloom Core Working Group"
verifiedPublisher: true
heroFeatured: true
featuredOrder: 1
updated: "2026-11-28"
toolName: "plan_safe_migration"
capabilities:
  filesystem: "read-only"
  network: "none"
  networkHosts: []
  secrets: []
inputParams:
  - name: "dialect"
    type: "string"
    required: true
    description: "Target SQL engine grammar used to compute lock acquisition levels."
    enumValues: ["postgres-17", "sqlite-3"]
  - name: "migrationPath"
    type: "string"
    required: true
    description: "Relative workspace path to the candidate SQL migration file."
  - name: "maxLockLevel"
    type: "string"
    required: false
    description: "Highest lock mode permitted during live production deployment."
    enumValues: ["SHARE_UPDATE_EXCLUSIVE", "ROW_EXCLUSIVE"]
sampleArgs:
  dialect: "postgres-17"
  migrationPath: "db/migrations/0042_add_invoice_currency.sql"
  maxLockLevel: "SHARE_UPDATE_EXCLUSIVE"
trace:
  trigger:
    prompt: "Audit migration 0042 for full-table locks before we merge."
    matchedRule: "sql_ddl_diff_guard (priority: deterministic)"
    latencyMs: 12
  toolCall:
    callId: "call_9f4c_01"
    latencyMs: 34
    payload:
      tool: "plan_safe_migration"
      dialect: "postgres-17"
      migrationPath: "db/migrations/0042_add_invoice_currency.sql"
      astStatements: 3
  verdict:
    status: "WARN_GUARDED"
    latencyMs: 9
    output:
      safeToApplyOnline: false
      blockingStatement: "ALTER TABLE invoices ADD COLUMN currency TEXT NOT NULL DEFAULT 'USD'"
      remediation: "Split into nullable ADD COLUMN, batched backfill, and NOT VALID CHECK constraint."
      estimatedLockMs: 0
prompts:
  - "Check db/migrations/0042_add_invoice_currency.sql for ACCESS EXCLUSIVE table locks on Postgres 17."
  - "Rewrite our pending SQLite index migration into an idempotent two-phase expand/contract sequence."
  - "Verify every SQL file under db/migrations/ added in the current branch passes zero-downtime rules."
---

## Why agents need a dedicated DDL lock analyzer

General-purpose coding models routinely generate `ALTER TABLE ... ADD COLUMN ... UNIQUE` or synchronous `CREATE INDEX` statements that pass unit tests on a 20-row fixture table and stall production traffic for six minutes. **Schema Migrator** runs an offline SQL parser as a local MCP protocol server so any coding agent receives exact lock-level telemetry before proposing a migration file.

## What the server inspects

- **Lock escalation graph**: Classifies every statement against Postgres 15–17 and SQLite WAL lock matrices (`ACCESS EXCLUSIVE`, `SHARE`, `SHARE UPDATE EXCLUSIVE`).
- **Two-phase expand/contract rewrites**: Emits drop-in multi-step replacement SQL (`CREATE INDEX CONCURRENTLY`, `ADD CONSTRAINT ... NOT VALID`, followed by `VALIDATE CONSTRAINT`).
- **Rollback symmetry**: Checks whether every `up.sql` mutation has a deterministic non-destructive `down.sql` or explicit irreversibility annotation.

## Sandbox & capability posture

Schema Migrator never opens a database socket and never reads connection strings. It parses `.sql` and schema snapshot files strictly inside the workspace directory in `read-only` mode, keeping total manifest overhead at **380 tokens**.
