---
title: Trigger a run
description: Start a run of a job right now, outside its schedule, with the same target and retry policy. Optionally wait for it to finish.
group: jobs
order: 6
method: POST
path: /jobs/{id}/runs
keywords: ["runs: triggering by hand", "manual runs", "wait parameter"]
params:
  - { name: id, in: path, type: string, required: true, description: "The job id." }
  - { name: wait, in: query, type: integer, description: "Hold the response open up to this many seconds (max 30) and return the finished run." }
  - { name: Idempotency-Key, in: header, type: string, description: "Prevents a double trigger if you retry after a network error." }
  - { name: body, in: body, type: string, description: "Replaces the target body for this run only." }
samples:
  - label: cURL
    lang: sh
    code: |
      curl -X POST "https://api.example.com/v1/jobs/job_7Hq2Lx9cTn/runs?wait=10" \
        -H "Authorization: Bearer $HALFTICK_KEY"
  - label: Node
    lang: js
    code: |
      const res = await fetch('https://api.example.com/v1/jobs/job_7Hq2Lx9cTn/runs?wait=10', {
        method: 'POST',
        headers: { Authorization: `Bearer ${process.env.HALFTICK_KEY}` },
      });
      const run = await res.json();
response:
  status: 202
  body: |
    {
      "id": "run_5Pz0nC7eWm",
      "object": "run",
      "job": "job_7Hq2Lx9cTn",
      "trigger": "manual",
      "status": "succeeded",
      "scheduled_for": "2026-12-07T15:24:09Z",
      "attempts": [
        { "n": 1, "status_code": 200, "duration_ms": 412 }
      ]
    }
---

Manual runs are marked `"trigger": "manual"` in history and count toward your monthly runs like any other. They are limited to 20 per minute per job.

Without `wait`, the response arrives at once with `"status": "dispatched"`. With `wait`, a run that is still going when the time is up is returned in its current state; poll [Retrieve a run](/api/retrieve-a-run/) for the rest.
