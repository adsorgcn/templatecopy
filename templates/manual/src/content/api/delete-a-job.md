---
title: Delete a job
description: Delete a job permanently. Pending runs are cancelled, run history is kept until it ages out, and the id is never reused.
group: jobs
order: 5
method: DELETE
path: /jobs/{id}
keywords: ["jobs: deleting"]
params:
  - { name: id, in: path, type: string, required: true, description: "The job id." }
samples:
  - label: cURL
    lang: sh
    code: |
      curl -X DELETE https://api.example.com/v1/jobs/job_3Vd8Wk1rYo \
        -H "Authorization: Bearer $HALFTICK_KEY"
  - label: Node
    lang: js
    code: |
      await fetch('https://api.example.com/v1/jobs/job_3Vd8Wk1rYo', {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${process.env.HALFTICK_KEY}` },
      });
response:
  status: 200
  body: |
    {
      "id": "job_3Vd8Wk1rYo",
      "object": "job",
      "deleted": true
    }
---

Deleting cannot be undone. If you might need the job again, pause it instead: a paused job costs nothing and keeps its configuration and signing secret.

Deleting a job that does not exist, or was already deleted, returns `404 not_found`, which makes the call safe to repeat in cleanup scripts.
