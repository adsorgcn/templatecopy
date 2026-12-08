---
title: Create a job
description: Schedule a new job. Halftick validates the schedule, works out the next run time and starts dispatching straight away.
group: jobs
order: 1
method: POST
path: /jobs
keywords: ["jobs: creating", schedule, target]
params:
  - { name: Idempotency-Key, in: header, type: string, description: "Makes the request safe to repeat for 24 hours. See 2.4 Idempotency." }
  - { name: name, in: body, type: string, required: true, description: "A label for people, up to 120 characters." }
  - { name: schedule, in: body, type: string, required: true, description: "A cron expression, a shortcut such as @daily, or @every with a duration." }
  - { name: timezone, in: body, type: string, description: "IANA time zone the schedule is evaluated in. Defaults to UTC." }
  - { name: target, in: body, type: object, required: true, description: "The request to send: method, url, and optional headers and body." }
  - { name: retry, in: body, type: object, description: "max_attempts, backoff, initial_delay and max_delay. Defaults to 3 exponential attempts." }
  - { name: timeout, in: body, type: integer, description: "Seconds to wait for each attempt, 1 to 300. Defaults to 30." }
  - { name: overlap, in: body, type: string, description: "skip, queue or allow. What to do when the previous run is still going." }
  - { name: tags, in: body, type: "string[]", description: "Up to 10 tags for filtering and alert routing." }
samples:
  - label: cURL
    lang: sh
    code: |
      curl https://api.example.com/v1/jobs \
        -H "Authorization: Bearer $HALFTICK_KEY" \
        -H "Content-Type: application/json" \
        -d '{
          "name": "Nightly sales report",
          "schedule": "30 6 * * *",
          "timezone": "Europe/London",
          "target": {
            "method": "POST",
            "url": "https://hooks.example.org/nightly-report"
          },
          "retry": { "max_attempts": 3 }
        }'
  - label: Node
    lang: js
    code: |
      const res = await fetch('https://api.example.com/v1/jobs', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.HALFTICK_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: 'Nightly sales report',
          schedule: '30 6 * * *',
          timezone: 'Europe/London',
          target: { method: 'POST', url: 'https://hooks.example.org/nightly-report' },
          retry: { max_attempts: 3 },
        }),
      });
      const job = await res.json();
  - label: Python
    lang: python
    code: |
      import os, requests

      job = requests.post(
          "https://api.example.com/v1/jobs",
          headers={"Authorization": f"Bearer {os.environ['HALFTICK_KEY']}"},
          json={
              "name": "Nightly sales report",
              "schedule": "30 6 * * *",
              "timezone": "Europe/London",
              "target": {"method": "POST", "url": "https://hooks.example.org/nightly-report"},
              "retry": {"max_attempts": 3},
          },
      ).json()
response:
  status: 201
  body: |
    {
      "id": "job_7Hq2Lx9cTn",
      "object": "job",
      "name": "Nightly sales report",
      "state": "active",
      "schedule": "30 6 * * *",
      "timezone": "Europe/London",
      "target": {
        "method": "POST",
        "url": "https://hooks.example.org/nightly-report",
        "headers": {}
      },
      "retry": { "max_attempts": 3, "backoff": "exponential", "initial_delay": "30s", "max_delay": "10m" },
      "timeout": 30,
      "overlap": "skip",
      "tags": [],
      "next_run_at": "2026-12-08T06:30:00Z",
      "created_at": "2026-12-07T15:02:11Z"
    }
---

Returns the job with `201 Created`. The job is `active` immediately; its first run happens at `next_run_at`, which is always in UTC.

Secrets in `target.headers` are encrypted on arrival. Later responses show only their last four characters, for example `"Authorization": "••••a9Qe"`.

## Validation

The schedule, time zone and target URL are checked before anything is saved. A schedule that never matches a real date, such as `0 0 31 2 *`, is rejected with `schedule_never_runs` rather than accepted and left idle.
