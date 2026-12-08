---
title: Update a job
description: Change any field of a job, pause it or resume it. Only the fields you send are changed; everything else stays as it was.
group: jobs
order: 4
method: PATCH
path: /jobs/{id}
keywords: ["jobs: pausing", "jobs: updating", resume]
params:
  - { name: id, in: path, type: string, required: true, description: "The job id." }
  - { name: state, in: body, type: string, description: "active or paused. Pausing stops new runs; runs in flight finish." }
  - { name: schedule, in: body, type: string, description: "A new schedule. next_run_at is recalculated at once." }
  - { name: target, in: body, type: object, description: "Replaces the whole target object, including headers." }
  - { name: retry, in: body, type: object, description: "Fields given here are merged into the current policy." }
samples:
  - label: cURL
    lang: sh
    code: |
      curl -X PATCH https://api.example.com/v1/jobs/job_7Hq2Lx9cTn \
        -H "Authorization: Bearer $HALFTICK_KEY" \
        -H "Content-Type: application/json" \
        -d '{ "state": "paused" }'
  - label: Node
    lang: js
    code: |
      await fetch('https://api.example.com/v1/jobs/job_7Hq2Lx9cTn', {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${process.env.HALFTICK_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ state: 'paused' }),
      });
response:
  status: 200
  body: |
    {
      "id": "job_7Hq2Lx9cTn",
      "object": "job",
      "state": "paused",
      "paused_at": "2026-12-07T15:20:44Z",
      "next_run_at": null
    }
---

Resuming a paused job does not replay the runs it missed while paused. The next run is the next scheduled time after you resume; for `@every` schedules, the interval restarts from the moment of resuming.
