---
title: Heartbeat monitors
description: Watch jobs you run yourself by pinging a unique URL when they finish; Halftick alerts you when a ping is late or reports a failure.
group: guides
order: 3
updated: 2026-11-16
keywords: [heartbeats, monitors, "grace period", "ping URL", "monitors: states", "dead man's switch"]
---

Not every task can be called over HTTP. Backups that run on a database host, a nightly batch inside a data warehouse, a script on a machine behind a firewall: for these, turn the relationship around. Your task pings Halftick when it finishes, and Halftick tells you when the ping does not come.

## Create a monitor

```sh
curl https://api.example.com/v1/monitors \
  -H "Authorization: Bearer $HALFTICK_KEY" \
  -d '{ "name": "Warehouse nightly load", "every": "24h", "grace": "45m" }'
```

The response contains a ping URL with a secret token. Anyone with the URL can ping it, so treat it like a password.

```text
https://ping.example.com/m/6sW1pK0cHq9zR4tY
```

## Ping it

Add one line at the end of the task. Use a short timeout and ignore errors, so a network hiccup on our side never fails your job.

```sh
./load-warehouse.sh && curl -fsS -m 10 --retry 3 https://ping.example.com/m/6sW1pK0cHq9zR4tY
```

To report the start as well, ping `/start` first. Halftick then also measures how long the task took, and alerts if a run starts but never finishes.

```sh
curl -fsS -m 10 https://ping.example.com/m/6sW1pK0cHq9zR4tY/start
./load-warehouse.sh
curl -fsS -m 10 https://ping.example.com/m/6sW1pK0cHq9zR4tY/$?
```

The last line sends the script's exit code. `0` counts as success; anything else marks the monitor as failed straight away.

## States

| State | When |
| --- | --- |
| `new` | Created, never pinged. |
| `up` | The last ping arrived on time and reported success. |
| `late` | The expected ping is overdue, but still inside the grace period. |
| `down` | The grace period has passed without a ping, or the last ping reported failure. |
| `paused` | You paused it; no alerts are sent. |

Alerts fire on the change to `down`, and again when the monitor recovers to `up`.

> [!TIP]
> Set the grace period to the longest normal delay plus a margin. A load that usually finishes at 02:10 but sometimes at 02:40 wants a grace of at least 45 minutes, or you will be woken for nothing.
