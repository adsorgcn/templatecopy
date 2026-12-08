---
title: Quickstart
description: Create an API key, schedule your first job, trigger it by hand and read the result of its first run, all in about five minutes.
group: start
order: 2
updated: 2026-12-02
keywords: [quickstart, "first job", "test keys", "runs: triggering by hand"]
---

You need a terminal with `curl` and a URL that answers HTTP requests. If you do not have one yet, any request bin works for this walkthrough; we use `https://hooks.example.org/nightly-report` below.

## Create a test key

Open **Settings → API keys** in the dashboard and choose **New test key**. Test keys start with `ht_test_`, run against the same API and the same scheduler, but never call URLs outside the allow-list you set for test mode, so you can experiment safely.

Export it for this session:

```sh
export HALFTICK_KEY="ht_test_9f3Kq2LmXa71Pz"
```

> [!WARNING]
> Never paste a live key (`ht_live_…`) into a shared terminal, a screenshot or a support ticket. If one leaks, rotate it from the dashboard; the old key stops working within ten seconds.

## Schedule a job

This job calls the report endpoint every day at 06:30 in London time and retries up to three times if it fails.

```sh
curl https://api.example.com/v1/jobs \
  -H "Authorization: Bearer $HALFTICK_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Nightly sales report",
    "schedule": "30 6 * * *",
    "timezone": "Europe/London",
    "target": { "method": "POST", "url": "https://hooks.example.org/nightly-report" },
    "retry": { "max_attempts": 3 }
  }'
```

The response is the new job. Note its `id` and `next_run_at`: Halftick has already worked out the next three runs and shows them in the dashboard.

```json
{
  "id": "job_7Hq2Lx9cTn",
  "name": "Nightly sales report",
  "state": "active",
  "next_run_at": "2026-12-08T06:30:00Z"
}
```

## Trigger it now

You do not have to wait until tomorrow morning. Start a run immediately; it uses the same target and retry policy as a scheduled one.

```sh
curl -X POST https://api.example.com/v1/jobs/job_7Hq2Lx9cTn/runs \
  -H "Authorization: Bearer $HALFTICK_KEY"
```

## Read the result

List the job's runs. The newest run comes first, with the status code and timing of every attempt.

```sh
curl "https://api.example.com/v1/runs?job=job_7Hq2Lx9cTn&limit=1" \
  -H "Authorization: Bearer $HALFTICK_KEY"
```

A run that reached your endpoint and got a `2xx` back has `"status": "succeeded"`. Anything else is described in [How a run works](/docs/start/how-a-run-works/).

> [!TIP]
> Add `?wait=10` to the trigger request and the API holds the response open for up to ten seconds, returning the finished run instead of a pending one. Handy in scripts and CI.

## Next steps

1. Swap the test key for a live key when you deploy.
2. Verify that requests really come from Halftick: [Verify webhook signatures](/docs/guides/verify-signatures/).
3. Decide what should happen when a run fails: [Alerts and notifications](/docs/guides/alerts/).
