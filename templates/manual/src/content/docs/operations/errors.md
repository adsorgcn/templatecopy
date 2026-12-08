---
title: Errors
description: The shape of every error the API returns, the error types and codes you can match on, and what to do about each one.
group: operations
order: 2
updated: 2026-11-24
keywords: [errors, "error codes", "request_id", "HTTP status codes", "schedule_invalid", troubleshooting]
---

Errors use conventional HTTP status codes and always return the same JSON shape, so one handler can deal with all of them.

```json
{
  "error": {
    "type": "invalid_request",
    "code": "schedule_invalid",
    "message": "The day-of-week field \"MON-FRY\" is not a valid range.",
    "param": "schedule",
    "request_id": "req_8Lr2Vx0aPq"
  }
}
```

Match on `type` and `code`, never on `message`: messages are written for people and we improve their wording. Include the `request_id` when you contact support; it lets us find the exact request in seconds.

## Error types

| Status | Type | Meaning |
| --- | --- | --- |
| 400 | `invalid_request` | A parameter is missing or wrong. `param` names it. |
| 401 | `authentication` | No key, or the key is revoked. |
| 403 | `permission` | The key is valid but lacks a scope. |
| 404 | `not_found` | No object with that id in this mode. |
| 409 | `conflict` | The request clashes with current state or an idempotency key. |
| 429 | `rate_limited` | Too many requests; see [Rate limits](/docs/operations/rate-limits/). |
| 500 | `server` | Something broke on our side. Safe to retry with backoff. |

## Common codes

| Code | Fix |
| --- | --- |
| `schedule_invalid` | Check the expression against [Schedule syntax](/docs/scheduling/schedule-syntax/). |
| `interval_too_short` | The schedule runs more often than your plan allows. |
| `timezone_unknown` | Use an IANA name such as `Asia/Singapore`, not an abbreviation like `SGT`. |
| `target_not_allowed` | Test keys can only call hosts on the test allow-list. |
| `job_limit_reached` | Delete or pause jobs, or upgrade your plan. |
| `idempotency_mismatch` | The same `Idempotency-Key` was sent with a different body. |

> [!NOTE]
> A `404` for an object you can see in the dashboard almost always means a mode mismatch: the object was created with a live key and you are asking with a test key, or the other way round.
