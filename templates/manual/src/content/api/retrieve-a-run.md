---
title: Retrieve a run
description: Fetch one run with every attempt, the response status, the first 2 KB of each response body and a timing breakdown in milliseconds.
group: runs
order: 2
method: GET
path: /runs/{id}
keywords: ["runs: retrieving", timings, attempts]
params:
  - { name: id, in: path, type: string, required: true, description: "The run id, starting with run_." }
samples:
  - label: cURL
    lang: sh
    code: |
      curl https://api.example.com/v1/runs/run_2bX8mQ4tLs \
        -H "Authorization: Bearer $HALFTICK_KEY"
  - label: Node
    lang: js
    code: |
      const res = await fetch('https://api.example.com/v1/runs/run_2bX8mQ4tLs', {
        headers: { Authorization: `Bearer ${process.env.HALFTICK_KEY}` },
      });
      const run = await res.json();
response:
  status: 200
  body: |
    {
      "id": "run_2bX8mQ4tLs",
      "object": "run",
      "job": "job_7Hq2Lx9cTn",
      "trigger": "schedule",
      "status": "succeeded",
      "scheduled_for": "2026-12-07T06:30:00Z",
      "dispatched_at": "2026-12-07T06:30:00.214Z",
      "finished_at": "2026-12-07T06:30:01.204Z",
      "attempts": [
        {
          "n": 1,
          "status_code": 200,
          "duration_ms": 990,
          "timing": { "dns": 4, "connect": 21, "tls": 38, "first_byte": 911 },
          "response_excerpt": "{\"ok\":true,\"rows\":1840}"
        }
      ]
    }
---

`dispatched_at` minus `scheduled_for` is the dispatch lag for this run; in the example it is 214 milliseconds. If you see lags over one second regularly, check the [status page](/status/) first and then tell us.
