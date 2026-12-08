---
title: Alerts and notifications
description: Send failures and late heartbeats to email or your own webhook, route them by job, and keep the night quiet with quiet hours and thresholds.
group: guides
order: 4
updated: 2026-11-18
keywords: [alerts, notifications, "quiet hours", "alert rules", thresholds, "webhooks: alerts"]
---

An alert rule decides who hears about a problem, and when. Without one, failures only show up in run history, which nobody reads at three in the morning.

## Channels

| Channel | Sends | Good for |
| --- | --- | --- |
| Email | A plain-text summary with a link to the run | Teams that triage in the morning |
| Webhook | A signed JSON `POST` to a URL you choose | Chat tools, incident tools, your own code |

Webhook alerts are signed exactly like job requests, so the same [verification code](/docs/guides/verify-signatures/) works for both.

```json
{
  "type": "run.failed",
  "job": { "id": "job_7Hq2Lx9cTn", "name": "Nightly sales report" },
  "run": { "id": "run_2bX8mQ4tLs", "status": "failed", "attempts": 3 },
  "url": "https://app.example.com/runs/run_2bX8mQ4tLs"
}
```

## Choosing what triggers an alert

Each rule matches events and, optionally, a set of jobs or monitors by tag.

- `run.failed` and `run.timed_out` for jobs,
- `monitor.down` and `monitor.up` for heartbeats,
- `job.paused` when a job is paused automatically after repeated failures.

Add a **threshold** to ignore one-off failures: "alert after 3 failed runs in a row" is usually right for jobs that run every few minutes.

## Quiet hours

Quiet hours hold non-urgent alerts and deliver them as one summary when the window ends. Rules marked **urgent** ignore quiet hours.

```json
{
  "quiet_hours": { "from": "22:00", "to": "07:30", "timezone": "Europe/Berlin" }
}
```

> [!NOTE]
> A job that fails ten times in a row is paused automatically and sends a `job.paused` event, so a broken endpoint cannot burn through your monthly runs overnight. Resume it from the dashboard or with `PATCH /v1/jobs/{id}`.

## Testing a rule

Choose **Send test alert** on the rule. The test event has `"test": true` in its body, so your webhook can tell it apart from a real failure.
