---
title: List jobs
description: Return the jobs in the current mode, newest first, with cursor pagination and filters for state and tag.
group: jobs
order: 2
method: GET
path: /jobs
keywords: [pagination, "jobs: listing", cursors]
params:
  - { name: state, in: query, type: string, description: "Only jobs in this state: active or paused." }
  - { name: tag, in: query, type: string, description: "Only jobs carrying this tag." }
  - { name: limit, in: query, type: integer, description: "1 to 100. Defaults to 20." }
  - { name: after, in: query, type: string, description: "Cursor from the previous page's next_cursor." }
samples:
  - label: cURL
    lang: sh
    code: |
      curl "https://api.example.com/v1/jobs?state=active&limit=2" \
        -H "Authorization: Bearer $HALFTICK_KEY"
  - label: Node
    lang: js
    code: |
      const res = await fetch('https://api.example.com/v1/jobs?state=active&limit=2', {
        headers: { Authorization: `Bearer ${process.env.HALFTICK_KEY}` },
      });
      const { data, next_cursor } = await res.json();
response:
  status: 200
  body: |
    {
      "object": "list",
      "data": [
        { "id": "job_7Hq2Lx9cTn", "name": "Nightly sales report", "state": "active", "next_run_at": "2026-12-08T06:30:00Z" },
        { "id": "job_3Vd8Wk1rYo", "name": "Expire trial accounts", "state": "active", "next_run_at": "2026-12-07T16:00:00Z" }
      ],
      "has_more": true,
      "next_cursor": "cur_job_3Vd8Wk1rYo"
    }
---

Lists are ordered by creation time, newest first. When `has_more` is `true`, pass `next_cursor` as `after` to get the next page. Cursors stay valid for 24 hours and are not affected by jobs created in the meantime, so you never see the same job twice in one pass.
