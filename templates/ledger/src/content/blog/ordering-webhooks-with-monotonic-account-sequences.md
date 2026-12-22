---
title: Why financial webhooks arrive out of order and how sequence numbers fix it
description: Timestamps lie across distributed workers. Attaching per-account monotonic sequence counters turns webhook consumers into deterministic state machines.
date: 2026-09-19
author: tessa-okafor
tags:
  - Webhooks
  - Audit Controls
  - Reconciliation
cover: audit-tree
featured: false
---

Imagine an enterprise customer upgrades a subscription at `14:00:00.102Z` and immediately applies a promotional credit note at `14:00:00.118Z`. Your ledger commits Entry A, then Entry B. Your webhook dispatcher fires Event A, then Event B.

Yet Event A hits a cold TLS connection on your ERP listener while Event B reuses a warm keep-alive socket—arriving **40 milliseconds earlier**. If your webhook handler blindly overwrites `account_cache.latest_balance = payload.balance`, your local projection now stays stuck on the *older* balance until the customer transacts again.

## Why wall-clock timestamps cannot order financial state

Wall clocks skew across virtual machines, leap-second smears flatten sub-millisecond intervals, and batch commits often share identical millisecond timestamps. Comparing `event.created_at` tells you roughly when something happened, never whether you missed an intermediate mutation.

## Per-account contiguous sequence numbers

In {{site.name}}, every account maintains an integer `sequence` counter incremented by `+1` each time a committed leg touches that account:

```json
{
  "type": "entry.reconciled",
  "account_sequences": {
    "acct_cus_northloom": 109,
    "acct_rev_saas_arr": 14820
  }
}
```

A downstream consumer only needs three branches when processing an event for `acct_cus_northloom` where local `applied_seq = 108`:

1. **`incoming_seq <= 108` (Duplicate or stale)**: Return `200 OK` immediately without mutating state.
2. **`incoming_seq === 109` (Exact next step)**: Apply the delta and advance `applied_seq = 109`.
3. **`incoming_seq > 109` (Gap detected)**: Park the event or query `GET /v1/balances?as_of_sequence=110` to catch up deterministically.

Coupled with a transactional outbox—so webhooks are never emitted from uncommitted memory—monotonic account sequences make downstream ERP syncs boring, testable and immune to network jitter.
