---
title: Intentional rest rings in the 28-day Streak Ledger
version: 2.2.0
codename: Cairn
date: 2026-08-30
summary: Mark any day as planned rest before noon — or schedule recurring rest days — so stepping outside without a screen keeps your four-week rhythm intact.
kinds: [new, improved]
screen: ledger
specimenLabel: INTENTIONAL REST RINGS
specimenValue: 28-DAY DISK SCAN · 0 GUILT
---

Unbroken 300-day app streaks rarely reflect healthy work; more often they measure anxiety about losing a counter. Version 2.2 teaches the **Streak Ledger** the difference between avoidance and rest.

## Planned rest rings

- Press `R` on **Today** (or configure recurring weekly rest days in `config.toml`) to write `rest: true` into that day's YAML frontmatter.
- The 28-day dot matrix renders rest days as calm hollow anodized rings instead of blank gaps, preserving your active cadence count.
- Clicking or tapping any of the twenty-eight cells previews the exact anchor task and logged focus minutes from that day's `.md` file without leaving the ledger.

## Fixes

- Corrected week-boundary alignment for locales whose calendar week starts on Monday versus Sunday.
- Improved high-contrast focus outlines across all 28 ledger cells when navigating with arrow keys.
