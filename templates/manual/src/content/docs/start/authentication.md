---
title: Authentication
description: How API keys work, the difference between test and live keys, scoped keys for CI, and how to rotate a key without downtime.
group: start
order: 3
updated: 2026-11-21
keywords: ["API keys", "keys: rotating", "keys: scopes", "test mode", "live mode", bearer token]
---

Every request to the API is authenticated with a secret key sent as a bearer token. There are no sessions and no cookies; the key alone identifies the workspace and what it may do.

```http
GET /v1/jobs HTTP/1.1
Host: api.example.com
Authorization: Bearer ht_live_4cT8nW0pRq2Jd6
```

Requests without a key, or with a key that has been revoked, get `401 Unauthorized`. Requests with a valid key that lacks the needed scope get `403 Forbidden`; see [Errors](/docs/operations/errors/).

## Test and live keys

| | Test keys | Live keys |
| --- | --- | --- |
| Prefix | `ht_test_` | `ht_live_` |
| Targets | Only hosts on your test allow-list | Any public HTTPS host |
| Counted toward plan limits | No | Yes |
| Run history kept | 3 days | 30 days (7 on Free) |

Objects created with a test key are invisible to live keys and the other way round. Moving a job to production means creating it again with a live key, which is deliberate: it stops a test schedule from quietly paging someone at night.

## Scopes

A key can be limited to the scopes it needs. Give your CI pipeline a key that can trigger runs but cannot delete jobs.

| Scope | Allows |
| --- | --- |
| `jobs:read` | List and retrieve jobs. |
| `jobs:write` | Create, update, pause and delete jobs. |
| `runs:read` | List and retrieve runs and attempts. |
| `runs:write` | Trigger runs and cancel pending ones. |
| `monitors:write` | Create monitors and change their settings. |

Keys created before 2026-11-01 have every scope. Edit them in **Settings → API keys** to narrow them down.

## Rotating a key

Rotate keys on a schedule, when someone leaves the team, and immediately if one might have leaked.

1. Create a new key with the same scopes.
2. Deploy it everywhere the old key is used.
3. Watch **Last used** on the old key; when it has not changed for a day, revoke it.

> [!NOTE]
> Revoking takes effect within ten seconds across every region. Runs that are already in flight finish; they were authorised when they started.

## Keeping keys out of code

Read keys from the environment or your platform's secret store, never from a file in the repository. Halftick scans public code hosts for strings that look like live keys and revokes any it finds, then emails the workspace owners.
