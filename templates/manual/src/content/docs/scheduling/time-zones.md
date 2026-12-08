---
title: Time zones and daylight saving
description: How Halftick evaluates schedules in a named time zone, and exactly what happens to runs during the daylight-saving gap and overlap.
group: scheduling
order: 2
updated: 2026-10-29
keywords: [time zones, "daylight saving", DST, UTC, "schedules: time zones", IANA]
---

Every job has a `timezone`, an IANA name such as `Europe/London` or `America/Sao_Paulo`. The schedule is evaluated in that zone, so `0 9 * * *` means nine in the morning *there*, all year round. If you leave it out, the job uses `UTC`.

Times in the API are always returned in UTC with a `Z` suffix. The dashboard shows both.

## Why not just use UTC?

A schedule written in UTC drifts by an hour against local time twice a year. That is fine for a cache refresh and wrong for a report that someone reads with their morning coffee. Use UTC for machine work and a named zone for anything tied to a human's day.

## The spring gap

When clocks go forward, one local hour does not exist. In London on 29 March 2026, 01:00 jumped straight to 02:00.

A run scheduled inside the missing hour happens **at the first valid minute after the gap**. A job set to `30 1 * * *` in `Europe/London` ran at 02:00 local time that day, once.

## The autumn overlap

When clocks go back, one local hour happens twice. In London on 25 October 2026, the hour from 01:00 to 02:00 was repeated.

A run scheduled inside the repeated hour happens **once, on the first occurrence**. Interval schedules (`@every`) are not affected by either change, because they count elapsed time rather than wall-clock time.

| Schedule in `Europe/London` | 29 March 2026 | 25 October 2026 |
| --- | --- | --- |
| `30 1 * * *` | 02:00 BST (moved) | 01:30 BST (once) |
| `0 3 * * *` | 03:00 BST | 03:00 GMT |
| `@every 1h` | Every 60 minutes | Every 60 minutes |

> [!NOTE]
> Time-zone rules change when governments change them. Halftick ships each new release of the time-zone database within seven days, and the changelog notes every update.

## Choosing a zone

Pick the zone of the people or systems the job serves, not the zone of your server. If a job serves several regions, create one job per region rather than doing time arithmetic in your handler.
