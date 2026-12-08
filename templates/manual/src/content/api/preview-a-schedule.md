---
title: Preview a schedule
description: Check a schedule before you save it. Returns the next ten run times in UTC and in the given time zone, or a precise error.
group: jobs
order: 7
method: POST
path: /schedules/preview
keywords: ["schedules: previewing", "next run times"]
params:
  - { name: schedule, in: body, type: string, required: true, description: "Any schedule a job accepts." }
  - { name: timezone, in: body, type: string, description: "IANA time zone. Defaults to UTC." }
  - { name: count, in: body, type: integer, description: "How many run times to return, 1 to 50. Defaults to 10." }
samples:
  - label: cURL
    lang: sh
    code: |
      curl https://api.example.com/v1/schedules/preview \
        -H "Authorization: Bearer $HALFTICK_KEY" \
        -H "Content-Type: application/json" \
        -d '{ "schedule": "0 9 * * MON-FRI", "timezone": "Asia/Singapore", "count": 3 }'
  - label: Node
    lang: js
    code: |
      const res = await fetch('https://api.example.com/v1/schedules/preview', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.HALFTICK_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ schedule: '0 9 * * MON-FRI', timezone: 'Asia/Singapore', count: 3 }),
      });
response:
  status: 200
  body: |
    {
      "schedule": "0 9 * * MON-FRI",
      "timezone": "Asia/Singapore",
      "description": "At 09:00, Monday to Friday",
      "runs": [
        { "utc": "2026-12-08T01:00:00Z", "local": "2026-12-08T09:00:00+08:00" },
        { "utc": "2026-12-09T01:00:00Z", "local": "2026-12-09T09:00:00+08:00" },
        { "utc": "2026-12-10T01:00:00Z", "local": "2026-12-10T09:00:00+08:00" }
      ]
    }
---

Previews are free: they do not count toward rate limits for writes, and they are the quickest way to check a daylight-saving edge case before it happens for real.
