---
title: "Performance budgets as architectural load limits"
description: "Why treating kilobytes and milliseconds like structural engineering tolerances keeps flagship websites under 0.9s LCP years after launch."
date: 2026-08-07
author: "lukas-brenner"
tags:
  - "Performance"
  - "Core Web Vitals"
  - "Static Web"
plate: "latency-pipe"
drawingNo: "JRN-04"
featured: false
draft: false
---

## Speed rarely dies in one commit

Nobody merges a pull request titled *"Slow down mobile checkout by 2.4 seconds."* Slow websites happen incrementally: an unsubsetted custom font family added in March, three third-party marketing scripts injected through a tag manager in May, a 900 KB hero PNG exported at 3x retina resolution in July, and a client-side state framework hydrated across fifty static prose pages in September.

Without hard structural load limits, every redesign begins fast on launch week and decays back into multi-second sluggishness within twelve months.

## Our non-negotiable load table

Every static marketing site and product interface {{site.name}} ships is bound by explicit numeric ceilings written into the Week 1 specification:

| Resource / Metric | Maximum Budget | Enforcement Mechanism |
| --- | --- | --- |
| Initial HTML + critical CSS | **<= 38 KB** compressed | Static build output check |
| Client-side JavaScript on prose routes | **<= 12 KB** compressed | Zero-hydration static templates |
| Interactive proof / caliper island JS | **<= 28 KB** compressed | Scoped vanilla TypeScript modules |
| Self-hosted WOFF2 variable fonts | **<= 2 preloaded files** | Local Latin subset, `font-display: swap` |
| Third-party font / script CDNs | **0 external origins** | Automated post-build `check:site` gate |
| Field P75 Largest Contentful Paint | **<= 0.9s** (4G mobile) | Pre-cutover throttled verification |
| Cumulative Layout Shift (CLS) | **<= 0.02** | Explicit intrinsic dimensions on all plates |

## Vector schematics beat raster screenshots on every axis

One of the highest-leverage decisions in technical web design is replacing 600 KB blurred raster screenshots with **inline architectural SVGs**. A crisp vector schematic explaining how a customs ledger or token pipeline works weighs 4 to 9 kilobytes, scales cleanly from a 320px phone screen to a 5K studio monitor, adapts natively to CSS custom properties, and paints in the very first HTML packet with zero secondary image fetch.

## Self-hosting everything eliminates tail latency

Every external hostname on a page forces a fresh DNS lookup, TLS handshake and third-party availability gamble before your visitor sees a single glyph. Serving variable WOFF2 fonts, vector artwork and scripts exclusively from your own edge origin turns P95 tail latency into a predictable constant — and ensures your site stays fast, private and self-contained for years.
