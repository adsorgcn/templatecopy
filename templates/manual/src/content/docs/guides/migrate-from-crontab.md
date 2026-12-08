---
title: Migrate from crontab
description: Move existing cron jobs to Halftick one line at a time, with a mapping for each field, a way to run both side by side, and a checklist for the switch.
group: guides
order: 2
updated: 2026-11-09
keywords: [crontab, migration, "cron: migrating", "environment variables", "side-by-side runs"]
sponsored:
  - name: Northbeam Hosting
    url: https://partners.example.net/northbeam?ref=halftick
    note: Small always-on servers from $4 a month, a good home for the endpoints your old cron scripts become.
  - name: Ledgerlog
    url: https://partners.example.net/ledgerlog?ref=halftick
    note: Searchable logs for those endpoints, with a free tier of 5 GB a month.
---

A crontab line has two halves: *when* and *what*. Halftick takes over the *when*. The *what*, your script, moves behind an HTTP endpoint so that Halftick can call it.

## Map each line

Take this line from a server's crontab:

```sh
15 3 * * * /usr/local/bin/backup-db.sh >> /var/log/backup.log 2>&1
```

| Crontab | Halftick |
| --- | --- |
| `15 3 * * *` | `"schedule": "15 3 * * *"` (same syntax) |
| The server's local time zone | `"timezone"`, set it explicitly |
| `/usr/local/bin/backup-db.sh` | An endpoint that runs the script, e.g. `POST /tasks/backup-db` |
| `>> /var/log/backup.log` | Run history, plus your own logging in the endpoint |
| `MAILTO=` | An [alert rule](/docs/guides/alerts/) |

> [!NOTE]
> Cron runs in the server's local zone, which is often UTC on cloud machines and local time on office servers. Check with `timedatectl` before you copy a schedule, or the job will run an hour early for half the year.

## Wrap the script

The endpoint should start the work, answer quickly and report failure with a non-`2xx` status. For a long task, answer `202` and record the outcome yourself, or use a [heartbeat monitor](/docs/guides/heartbeat-monitors/) at the end of the script.

```sh
#!/usr/bin/env sh
# tasks/backup-db: called by Halftick, exits non-zero on failure
set -eu
pg_dump --format=custom "$DATABASE_URL" > "/backups/db-$(date +%F).dump"
```

Environment variables that the crontab set at the top of the file now belong to the service hosting the endpoint, not to Halftick. Halftick only sends the headers and body you configure on the job.

## Run both side by side

For one week, keep the crontab line and add the Halftick job, with the endpoint in *dry-run* mode: it logs that it was called and returns `200` without doing the work. Compare the timestamps. When they agree, switch the endpoint to do real work and comment out the crontab line.

## Checklist before you remove the crontab line

- The Halftick job has run on schedule every day for a week.
- An alert rule sends failures somewhere a human will see them.
- The endpoint verifies [signatures](/docs/guides/verify-signatures/).
- The old log file has been archived where your team can still find it.
