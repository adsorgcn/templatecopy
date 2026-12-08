---
title: Idempotency
description: Make duplicate deliveries harmless with the run id we send on every request, and make your own API calls safe to repeat with Idempotency-Key.
group: scheduling
order: 4
updated: 2026-11-12
keywords: [idempotency, "Idempotency-Key", duplicates, "at-least-once delivery", "Halftick-Run-Id"]
---

Two kinds of repetition matter: Halftick reaching your endpoint twice for the same run, and your code calling the Halftick API twice for the same change. Both have a simple fix.

## Incoming requests: dedupe on the run id

Every request we send carries two headers:

```http
Halftick-Run-Id: run_2bX8mQ4tLs
Halftick-Attempt: 2
```

The run id is the same for every attempt of a run and never reused. Store the ids you have finished processing and skip any you have already seen. A unique index is enough:

```sql
CREATE TABLE processed_runs (
  run_id text PRIMARY KEY,
  done_at timestamptz NOT NULL DEFAULT now()
);
```

Insert the id at the start of your handler. If the insert fails on the unique constraint, answer `200` and return without doing the work again.

> [!NOTE]
> Keep ids for at least seven days. Duplicate deliveries we have measured arrive within minutes, but seven days covers manual re-runs from the dashboard too.

## Outgoing requests: Idempotency-Key

When you create a job or trigger a run, a network error can leave you unsure whether the request arrived. Send an `Idempotency-Key` header and you can simply repeat it.

```sh
curl https://api.example.com/v1/jobs \
  -H "Authorization: Bearer $HALFTICK_KEY" \
  -H "Idempotency-Key: deploy-2026-12-04-nightly-report" \
  -d @job.json
```

For 24 hours, a repeated request with the same key returns the original response instead of creating a second job. A repeat with the same key but a different body is rejected with `409 idempotency_mismatch`.

Use a key that describes the intended change, such as a deploy id plus the job name. Random UUIDs work too, as long as you reuse the same one when you retry.
