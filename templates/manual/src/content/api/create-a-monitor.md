---
title: Create a monitor
description: Create a heartbeat monitor and get its secret ping URL. Halftick expects a ping every interval and alerts after the grace period.
group: monitors
order: 1
method: POST
path: /monitors
keywords: ["monitors: creating", heartbeats, "ping URL"]
params:
  - { name: name, in: body, type: string, required: true, description: "A label for people." }
  - { name: every, in: body, type: duration, required: true, description: "How often a ping is expected, e.g. 15m or 24h." }
  - { name: grace, in: body, type: duration, description: "How long after the expected time before alerting. Defaults to 10% of every, minimum 1m." }
  - { name: tags, in: body, type: "string[]", description: "Tags for alert routing." }
samples:
  - label: cURL
    lang: sh
    code: |
      curl https://api.example.com/v1/monitors \
        -H "Authorization: Bearer $HALFTICK_KEY" \
        -H "Content-Type: application/json" \
        -d '{ "name": "Warehouse nightly load", "every": "24h", "grace": "45m" }'
  - label: Node
    lang: js
    code: |
      const res = await fetch('https://api.example.com/v1/monitors', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.HALFTICK_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name: 'Warehouse nightly load', every: '24h', grace: '45m' }),
      });
response:
  status: 201
  body: |
    {
      "id": "mon_4Ka9sD2fLx",
      "object": "monitor",
      "name": "Warehouse nightly load",
      "state": "new",
      "every": "24h",
      "grace": "45m",
      "ping_url": "https://ping.example.com/m/6sW1pK0cHq9zR4tY",
      "created_at": "2026-12-07T15:31:02Z"
    }
---

The ping URL is shown in full only in this response and in the dashboard. Pings themselves need no API key, which is what makes them easy to add to scripts on machines that should never hold one. See [Heartbeat monitors](/docs/guides/heartbeat-monitors/) for the ping formats.
