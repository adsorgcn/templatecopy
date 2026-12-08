---
title: Schedule syntax
description: Write schedules as five-field cron expressions, shortcuts such as @daily, or fixed intervals like @every 15m, with a table of tested examples.
group: scheduling
order: 1
updated: 2026-11-18
keywords: [cron, "schedules: syntax", "@every", "@daily", intervals, "minimum interval"]
---

A job's `schedule` is a string. Halftick accepts three forms and checks every schedule when you save it, so a typo is rejected with a `schedule_invalid` error instead of silently never running.

## Cron expressions

Five fields separated by spaces, read left to right:

```text
┌──────── minute        0–59
│ ┌────── hour          0–23
│ │ ┌──── day of month  1–31
│ │ │ ┌── month         1–12 or JAN–DEC
│ │ │ │ ┌ day of week   0–6 or SUN–SAT (0 is Sunday)
│ │ │ │ │
30 6 * * MON-FRI
```

Each field takes a single value (`6`), a list (`1,15`), a range (`MON-FRI`), a step (`*/10`) or a step over a range (`9-17/2`). When both day-of-month and day-of-week are set, a run happens when *either* matches, which is how classic cron behaves.

Halftick does not support a sixth seconds field. Schedules are evaluated on whole minutes, and dispatch accuracy within that minute is described in [How a run works](/docs/start/how-a-run-works/).

## Shortcuts

| Shortcut | Same as | Runs |
| --- | --- | --- |
| `@hourly` | `0 * * * *` | At the start of every hour |
| `@daily` | `0 0 * * *` | Every day at midnight |
| `@weekly` | `0 0 * * SUN` | Sundays at midnight |
| `@monthly` | `0 0 1 * *` | The first day of every month |
| `@yearly` | `0 0 1 1 *` | 1 January at midnight |

## Fixed intervals

`@every` followed by a duration runs the job at a fixed interval, measured from when you created or last resumed it rather than from the top of the hour.

```text
@every 90s
@every 15m
@every 2h30m
```

The shortest interval depends on your plan: 5 minutes on Free, 1 minute on Pro and 30 seconds on Scale. See [Limits and quotas](/docs/operations/limits/).

## Examples

| Schedule | Meaning |
| --- | --- |
| `*/5 * * * *` | Every five minutes |
| `0 9 * * MON-FRI` | 09:00 on weekdays |
| `0 */6 * * *` | Every six hours, on the hour |
| `15 2 1,15 * *` | 02:15 on the 1st and the 15th |
| `0 18 * * FRI` | Friday at 18:00 |
| `@every 45m` | Every 45 minutes from creation |

> [!TIP]
> Not sure what a schedule does? Send it to `POST /v1/schedules/preview` with a time zone and the API returns the next ten run times. The dashboard uses the same endpoint while you type.
