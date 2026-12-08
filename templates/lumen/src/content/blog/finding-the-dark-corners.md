---
title: Finding the dark corners of a wiki
description: Every answer leaves a trail. How we turned the questions people ask into a weekly list of pages that contradict each other, have gone stale or don't exist yet.
date: 2026-07-15
author: jonah-whitlock
tags: [Product, Documentation]
cover: lattice
---

Every documentation team has the same quarterly ritual: someone proposes an audit, a spreadsheet of every page is created, the first fifty rows get reviewed and the project quietly dies. The problem isn't effort. It's that nobody knows which pages matter.

Answers know. Every time Lampwright answers a question, it records which pages it used, which it rejected and why. Aggregate that over a few weeks and the weak spots light up on their own.

## Three signals

**Contradiction.** Two passages from different sources give different answers to the same question. The billing handbook says 30 days, the pinned message in `#finance-ops` adds a second approver. Neither is necessarily wrong, but one of them is incomplete.

**Override.** An answer had to prefer a newer source over the page that was supposed to be authoritative. If that happens to the same page week after week, the page is stale, even if somebody edited a typo in it yesterday.

**Gap.** A question came up repeatedly and nothing supported an answer. That's a page that should exist.

## Designing a report people actually read

Our first version was a dashboard. Admins loved it; nobody acted on it. The second version sends each item to the person who owns the page, in the tool they already use, with the evidence attached: the two conflicting passages, or the five questions that fell into the gap.

We also learned to rank by *how often it hurts*. A contradiction that affected two hundred answers last week goes first. A stale page nobody asks about can wait.

## What happens next

At Halvard, the quality team cleared 212 stale and conflicting pages in a quarter. They didn't run an audit. They worked through a list that refreshed every Monday, sorted by impact, until it was short.

That's the idea: documentation maintenance as a side effect of people asking questions, not a project anyone has to start.
