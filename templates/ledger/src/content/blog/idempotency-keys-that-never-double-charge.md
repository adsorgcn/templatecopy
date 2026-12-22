---
title: Designing idempotency keys that never double-charge on a flaky network
description: How deterministic key derivation, canonical payload hashing and lease states turn ambiguous TCP timeouts into safe retries.
date: 2026-11-06
author: devon-mercer
tags:
  - Reliability
  - API Design
  - Distributed Systems
cover: webhook-seal
featured: false
---

When an HTTP client sends `POST /v1/entries` and the socket times out after five seconds, the caller faces the classic distributed systems dilemma: **did the packet drop before reaching the server, or did the response drop *after* the ledger committed?**

If the caller generates a fresh random UUID inside its retry loop, a retry becomes a duplicate charge. If the caller refuses to retry, an invoice stays stuck in limbo until an operator intervenes by hand.

## Derive keys from business facts, not `randomUUID()` at call time

An effective `Idempotency-Key` is a deterministic fingerprint of the **business transition** you intend to perform:

```txt
idem_meter_{organization_id}_{window_start_epoch}
idem_invoice_{invoice_id}_attempt_{payment_intent_version}
idem_refund_{original_entry_id}_slice_{line_item_id}
```

Because any worker recovering that job computes the exact same string, crashes and queue redeliveries automatically converge on the same ledger key.

## The three states of an idempotency record

Inside {{site.name}}, an idempotency slot transitions through three explicit states stored in the same serializable transaction as the journal legs:

- **`IN_FLIGHT` (short lease)**: A concurrent retry arriving while the first request is still executing receives `409 Conflict` with `Retry-After: 1`, preventing thundering-herd races.
- **`COMMITTED` (terminal)**: Stores the HTTP status code, canonical SHA-256 request body hash and serialized receipt. Identical retries replay the exact `201 Created` body; altered payloads with the same key fail loudly.
- **`ABORTED_VALIDATION` (deterministic error)**: Client schema errors (`422`) do not poison the key forever, whereas domain rejections such as insufficient escrow funds record an auditable terminal result.

> "Idempotency is not a caching layer bolted onto an API gateway. Unless the idempotency record commits atomically with the ledger legs, a crash between the two brings the double-charge right back."
