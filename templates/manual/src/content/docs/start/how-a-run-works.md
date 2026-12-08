---
title: How a run works
description: The life of a run from the moment it is scheduled to the moment it is recorded, including every status a run can end in and why.
group: start
order: 4
updated: 2026-11-26
keywords: ["runs: statuses", attempts, timeout, "dispatch lag", skipped runs, "overlap: concurrent runs"]
---

A run is created the moment its scheduled time arrives. From then on it moves through a short, fixed sequence of states, and every change is timestamped to the millisecond.

## The sequence

1. **Scheduled.** The run exists and has a `scheduled_for` time. You can see upcoming runs up to 24 hours ahead.
2. **Dispatched.** A dispatcher picks the run up and opens a connection to your target. Over the last 90 days the 99th percentile delay between `scheduled_for` and dispatch was 380 milliseconds.
3. **Attempting.** We send the request and wait up to the job's `timeout` (1 to 300 seconds, default 30).
4. **Finished.** The run ends in one of the statuses below and is written to the run history.

## Final statuses

| Status | Meaning |
| --- | --- |
| `succeeded` | Your endpoint answered with a `2xx` status code within the timeout. |
| `failed` | Every allowed attempt ended in an error or a non-`2xx` code. |
| `timed_out` | The last attempt did not receive a response before the timeout. |
| `skipped` | The run was not attempted, because the previous run was still going and the job's overlap policy is `skip`. |
| `cancelled` | Someone cancelled the run before it finished. |

A run with retries left is shown as `retrying` between attempts. That is not a final state; it always ends in one of the five above.

## What we record

For each attempt Halftick stores the request we sent, the status code, the response headers, the first 2 KB of the response body and the timing split into DNS, connect, TLS and time to first byte. Response bodies longer than 2 KB are cut; we never store more, so do not rely on run history as a log archive.

## When runs overlap

If a job runs every minute and one run takes ninety seconds, the next one is due while the first is still busy. The job's `overlap` setting decides what happens:

- `skip` (default) records the new run as `skipped` and moves on.
- `queue` holds the new run until the previous one finishes, up to one queued run per job.
- `allow` starts it anyway, so two runs of the same job are in flight together.

> [!TIP]
> If your endpoint is slow on purpose, for example a report that takes two minutes to build, respond with `202 Accepted` straight away and do the work in the background. The run succeeds immediately and never overlaps.
