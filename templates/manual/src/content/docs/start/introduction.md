---
title: Introduction
description: What Halftick does, the four objects you will work with, and how this manual is numbered so you can cite any line of it.
group: start
order: 1
updated: 2026-11-30
keywords: [jobs, runs, monitors, alerts, "addresses: how sections are numbered"]
---

Halftick calls an HTTP endpoint for you on a schedule. You describe *what* to call and *when*; Halftick dispatches the request within one second of the scheduled time, retries it when it fails, keeps a record of every attempt and tells you when something stops working.

It replaces the crontab on the one server nobody wants to touch, the "cron" container that silently died last spring, and the queue worker that exists only to wake up at 03:00.

## The four objects

Everything in Halftick is one of four things. Each has an id with a fixed prefix, so you can tell them apart in logs.

| Object | Prefix | What it is |
| --- | --- | --- |
| Job | `job_` | A target URL, a schedule and a retry policy. |
| Run | `run_` | One scheduled execution of a job, with every attempt it took. |
| Monitor | `mon_` | A heartbeat you ping from your own code; we alert when it goes quiet. |
| Alert rule | `alr_` | Where to send a message when a job fails or a monitor is late. |

A job produces runs. A run contains one or more *attempts*: the first request, plus any retries. Monitors work the other way round: instead of Halftick calling you, you call Halftick.

## What Halftick is not

Halftick does not run your code. It sends an HTTP request to code you already host, waits up to the timeout you set (30 seconds by default) and records what came back. If you need a place to run the code itself, put it behind any HTTPS endpoint: a serverless function, a route in your existing app, or a small service.

> [!NOTE]
> Delivery is **at least once**. On rare occasions, such as a network partition between our dispatcher and your server, the same run can reach you twice. [Idempotency](/docs/scheduling/idempotency/) explains the one header you need to make that harmless.

## How this manual is numbered

Every section has an address. Chapters are numbered 1 to 4, sections inside them 1.1, 1.2 and so on, and the API reference is Appendix A. Headings inside a page continue the number (2.3.1), and every paragraph carries a mark: 2.3.1¶2 is the second paragraph under the first heading of section 2.3.

Point at a paragraph on a wide screen and its address appears in the left margin; click it to copy a link to that exact line. In search, type an address such as `2.3` or `A.4` to jump straight to it. Every page is also available as plain Markdown by adding `.md` to its URL, which is the easiest way to hand a section to an AI assistant.

## Where to go next

- New to Halftick: follow the [Quickstart](/docs/start/quickstart/), it takes about five minutes.
- Moving existing cron jobs: read [Migrate from crontab](/docs/guides/migrate-from-crontab/).
- Building an integration: start with [Authentication](/docs/start/authentication/) and the [API reference](/api/).
