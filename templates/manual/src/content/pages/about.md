---
title: About
description: Who makes Halftick, why it exists, and how this manual is written and kept accurate against the running API.
updated: 2026-12-01
---

{{company}} is a team of nine people who spent a decade being woken up by cron jobs. We built {{name}} because "the script runs at three, unless the server was rebooted, in which case nobody knows" is not a schedule.

## What we believe about schedules

A schedule is a promise to someone: the report will be there at 06:30, the trial will expire at midnight their time, the backup will have run before anyone needs it. Keeping that promise means running on time, saying clearly when something failed, and never running the same thing twice by surprise. Everything in the product, and in this manual, is measured against that.

## How this manual is kept honest

Every example in the docs and the API reference runs against the real API in our test suite before a page is published. When an example starts failing, the build fails, and the page is fixed before anything else ships. The date under each page is the last time it was checked that way.

Sections are numbered so that support conversations can point at an exact line. If something here is wrong or unclear, quote its address in an email to [{{email}}](mailto:{{email}}) and we will fix it, usually the same week.

## Where we are

We are a remote company registered in England and Wales, with people in four time zones. Which, as you can imagine, is something we have opinions about.
