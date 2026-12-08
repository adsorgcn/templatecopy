---
title: List runs
description: Return runs across all jobs or for one job, newest first, filtered by status and time range. Includes every attempt of each run.
group: runs
order: 1
method: GET
path: /runs
keywords: ["runs: listing", "run history", filtering]
params:
  - { name: job, in: query, type: string, description: "Only runs of this job." }
  - { name: status, in: query, type: string, description: "succeeded, failed, timed_out, skipped or cancelled. Comma-separate to combine." }
  - { name: since, in: query, type: timestamp, description: "Only runs scheduled at or after this time (RFC 3339)." }
  - { name: limit, in: query, type: integer, description: "1 to 100. Defaults to 20." }
  - { name: after, in: query, type: string, description: "Cursor from next_cursor." }
samples:
  - label: cURL
    lang: sh
    code: |
      curl "https://api.example.com/v1/runs?status=failed,timed_out&since=2026-12-01T00:00:00Z" \
        -H "Authorization: Bearer $HALFTICK_KEY"
  - label: Python
    lang: python
    code: |
      import os, requests

      runs = requests.get(
          "https://api.example.com/v1/runs",
          headers={"Authorization": f"Bearer {os.environ['HALFTICK_KEY']}"},
          params={"status": "failed,timed_out", "since": "2026-12-01T00:00:00Z"},
      ).json()["data"]
response:
  status: 200
  body: |
    {
      "object": "list",
      "data": [
        {
          "id": "run_9Tg4hJ2kBw",
          "job": "job_3Vd8Wk1rYo",
          "status": "failed",
          "scheduled_for": "2026-12-05T16:00:00Z",
          "attempts": [
            { "n": 1, "status_code": 502, "duration_ms": 30012 },
            { "n": 2, "status_code": 502, "duration_ms": 30008 },
            { "n": 3, "status_code": 500, "duration_ms": 1204 }
          ]
        }
      ],
      "has_more": false,
      "next_cursor": null
    }
---

Runs are kept for your plan's history window (7, 30 or 90 days); older runs are no longer returned. To keep them longer, export them on a schedule, for example with a Halftick job that calls your own archiving endpoint once a day.
