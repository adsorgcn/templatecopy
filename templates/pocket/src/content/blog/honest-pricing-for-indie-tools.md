---
title: "Pricing indie utilities honestly: why we sell an offline Lifetime Key"
description: Subscriptions make sense for ongoing server bandwidth, not for reading local files on your own computer. Here is how we split the two cleanly.
date: 2026-08-19
author: devon-hartley
tags: [Licensing, Indie software, Sustainability]
screen: ledger
featured: false
---

People are rightly exhausted by paying eight dollars a month to rent a simple checklist or timer that runs entirely on their own hardware. At the same time, indie studios that promise "free cloud servers forever" on a one-time ten-dollar sale eventually run out of runway when bandwidth bills compound.

When we structured [Pricing](/pricing/) for {{site.name}}, we separated **local computation** from **ongoing relay infrastructure**:

## 1. Local single-device use costs $0 forever

If you work on one computer or sync `~/Sundial/` through your own network drive, the Free Forever build has no trial countdown, no watermark and no nag banner. It costs us zero server pennies when you run it, so we never meter your local files.

## 2. Buy the binary outright with an offline `.lic` keyfile

For **$68 once**, the **Lifetime Key** unlocks every v2.x desktop, slate and handset feature across five personal machines using an Ed25519-signed `.lic` file verified completely offline. Because three years of encrypted peer relay costs us less than four dollars in compressed ciphertext transfer per user, we bundle three full years of relay right into that key — and local sync works forever regardless.

## 3. Continuous relay for people who prefer annual billing

For users who carry six or seven devices and want every future major release (`v3`, `v4` and beyond) plus continuous encrypted relay under one small line item, **Pro Annual** sits at **$24/year** — two dollars a month, cancelable anytime without losing access to a single Markdown file on disk.

Honest pricing respects where the electricity actually burns.
