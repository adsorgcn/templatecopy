---
title: Strict payload hashing & 30-day idempotency windows
version: 2.11.0
date: 2026-09-29
summary: Growth Ledger workspaces now retain idempotency fingerprints for 30 days and return structured diff hints on 409 conflicts.
kinds:
  - security
  - improved
---

## Catching accidental key reuse early

Reusing an `Idempotency-Key` across two different payment amounts is almost always a subtle bug in upstream queue retry code. {{site.name}} computes a canonical SHA-256 digest of every normalized request body on first sight.

- **Growth Ledger** retention increased from 72 hours to **30 full days** (365 days on Enterprise), protecting against delayed dead-letter queue replays.
- When a duplicate key arrives with a mismatched payload, the `409 Conflict` response body now identifies the first diverging field path (`legs[2].amount`) without leaking sensitive metadata.
