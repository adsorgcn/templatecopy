---
title: Rate limits
description: How many API requests you can make, the headers that tell you where you stand, and a retry loop that handles 429 responses correctly.
group: operations
order: 1
updated: 2026-11-20
keywords: ["rate limits", "429 Too Many Requests", "RateLimit headers", "Retry-After", throttling]
---

Rate limits protect the API from runaway scripts, including well-meaning ones. They apply per API key and do not affect scheduled runs: a job dispatches on time even if your key is being throttled.

## The limits

| Requests | Limit per key |
| --- | --- |
| Reads (`GET`) | 300 per 10 seconds |
| Writes (`POST`, `PATCH`, `DELETE`) | 100 per 10 seconds |
| Manual run triggers | 20 per minute per job |
| Monitor pings | 10 per minute per monitor |

Scale plans can ask for higher limits from **Settings → Plan**.

## Reading the headers

Every response tells you how much room you have left:

```http
RateLimit-Limit: 100
RateLimit-Remaining: 37
RateLimit-Reset: 6
```

`RateLimit-Reset` is the number of seconds until the window resets. When you run out, the API answers `429` with a `Retry-After` header in seconds.

## Handling 429

Wait for `Retry-After`, then try again. Do not retry immediately in a tight loop; requests that arrive while you are limited still count.

```js
async function call(url, init, tries = 5) {
  for (let i = 0; i < tries; i++) {
    const res = await fetch(url, init);
    if (res.status !== 429) return res;
    const wait = Number(res.headers.get('Retry-After') ?? 1);
    await new Promise((r) => setTimeout(r, wait * 1000));
  }
  throw new Error('Still rate limited after retries');
}
```

> [!TIP]
> If you sync jobs from a config file on every deploy, list them once with `GET /v1/jobs?limit=100` and only send `PATCH` requests for the ones that changed. Most deploys then cost two or three writes instead of one per job.
