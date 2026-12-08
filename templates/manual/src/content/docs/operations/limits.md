---
title: Limits and quotas
description: Plan limits for jobs, runs, schedule intervals and history, plus the fixed technical limits on request size, timeouts and headers.
group: operations
order: 3
updated: 2026-12-02
keywords: [limits, quotas, plans, "history retention", "payload size", "timeout: maximum"]
---

Two kinds of limits apply: plan limits, which grow when you upgrade, and technical limits, which are the same for everyone.

## Plan limits

| | Free | Pro | Scale |
| --- | --- | --- | --- |
| Active jobs | 5 | 200 | 2,000 |
| Runs per month | 1,000 | 100,000 | 2,000,000 |
| Shortest interval | 5 minutes | 1 minute | 30 seconds |
| Heartbeat monitors | 3 | 50 | 500 |
| Run history | 7 days | 30 days | 90 days |
| Alert channels | Email | Email, webhook | Email, webhook |

Runs that are `skipped` do not count toward the monthly total. Retries do not either: a run that takes three attempts counts once.

## When you reach a limit

At 80% and 100% of your monthly runs we email the workspace owners. At 100%, scheduled runs keep going for a grace allowance of 10% while you decide; after that, new runs are recorded as `skipped` with the reason `quota_exceeded` until the month resets or you upgrade.

## Technical limits

| Limit | Value |
| --- | --- |
| Request body we send | 64 KB |
| Request headers we send | 30 headers, 8 KB in total |
| Response body we store | First 2 KB |
| Timeout per attempt | 1 to 300 seconds |
| Job name | 120 characters |
| Tags per job | 10 |

> [!TIP]
> If a job needs a large payload, store it on your side and send only an id. Smaller requests are faster to dispatch, easier to read in run history and never hit the 64 KB ceiling.
