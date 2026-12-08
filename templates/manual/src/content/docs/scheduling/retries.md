---
title: Retries and backoff
description: Which failures Halftick retries, how long it waits between attempts, how jitter spreads the load, and how to stop retries from your endpoint.
group: scheduling
order: 3
updated: 2026-12-01
keywords: [retries, backoff, "backoff: exponential", jitter, "Retry-After", "status codes: retried"]
---

A failed attempt is not the end of a run. Unless you turn retries off, Halftick tries again with a growing pause between attempts, and records each one.

## What counts as a failure

An attempt fails, and is retried, when:

- the connection cannot be opened or TLS fails,
- no response arrives before the job's `timeout`,
- the response status is `408`, `425`, `429` or any `5xx`.

Any other `4xx` status is treated as final and is **not** retried. A `400` or `404` usually means the request itself is wrong, and sending it again will not fix it.

## The retry policy

Set it on the job as `retry`:

```json
{
  "retry": {
    "max_attempts": 4,
    "backoff": "exponential",
    "initial_delay": "30s",
    "max_delay": "10m"
  }
}
```

| Field | Default | Range |
| --- | --- | --- |
| `max_attempts` | `3` | 1–10, counting the first attempt |
| `backoff` | `exponential` | `exponential` or `fixed` |
| `initial_delay` | `30s` | 5 s – 1 h |
| `max_delay` | `10m` | up to 6 h |

With exponential backoff the pause doubles each time and is capped at `max_delay`. The policy above waits about 30 seconds, then 60, then 120 before the fourth and final attempt.

## Jitter

Every pause is shifted at random by up to ±20%. If a thousand jobs fail at the same moment because a shared dependency is down, their retries spread out instead of arriving together and knocking it over again.

## Respecting Retry-After

If your endpoint answers `429` or `503` with a `Retry-After` header, Halftick waits that long instead, as long as it is under `max_delay`. This is the polite way to say "not now" from a busy service.

```http
HTTP/1.1 503 Service Unavailable
Retry-After: 120
```

> [!WARNING]
> A run keeps its original `scheduled_for` time across retries. If retries are still going when the next scheduled run is due, the job's overlap policy applies; see [How a run works](/docs/start/how-a-run-works/).

## Turning retries off

Set `max_attempts` to `1`. To stop retries for one run only, answer the attempt with the header `Halftick-Retry: stop`; the run ends as `failed` and no further attempts are made.
