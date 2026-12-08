---
title: Retrieve a job
description: Fetch one job by id, including its current state, its full configuration and the next three times it is due to run.
group: jobs
order: 3
method: GET
path: /jobs/{id}
keywords: ["jobs: retrieving", "upcoming runs"]
params:
  - { name: id, in: path, type: string, required: true, description: "The job id, starting with job_." }
  - { name: expand, in: query, type: string, description: "Set to last_run to include the most recent finished run." }
samples:
  - label: cURL
    lang: sh
    code: |
      curl "https://api.example.com/v1/jobs/job_7Hq2Lx9cTn?expand=last_run" \
        -H "Authorization: Bearer $HALFTICK_KEY"
  - label: Node
    lang: js
    code: |
      const res = await fetch('https://api.example.com/v1/jobs/job_7Hq2Lx9cTn?expand=last_run', {
        headers: { Authorization: `Bearer ${process.env.HALFTICK_KEY}` },
      });
      const job = await res.json();
response:
  status: 200
  body: |
    {
      "id": "job_7Hq2Lx9cTn",
      "object": "job",
      "name": "Nightly sales report",
      "state": "active",
      "schedule": "30 6 * * *",
      "timezone": "Europe/London",
      "upcoming": [
        "2026-12-08T06:30:00Z",
        "2026-12-09T06:30:00Z",
        "2026-12-10T06:30:00Z"
      ],
      "last_run": {
        "id": "run_2bX8mQ4tLs",
        "status": "succeeded",
        "finished_at": "2026-12-07T06:30:01.204Z"
      }
    }
---

`upcoming` lists the next three run times in UTC, already adjusted for daylight-saving changes in the job's time zone. A paused job returns an empty `upcoming` list.
