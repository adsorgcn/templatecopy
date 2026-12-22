---
title: Designing a battery-miser radial timer that sleeps between ticks
description: How replacing 60 fps animation loops with monotonic deadline timestamps cut Sundial's active timer CPU usage below 0.03 percent.
date: 2026-10-03
author: maren-solberg
tags: [Engineering, Performance, Power]
screen: dial
featured: false
---

A countdown timer is mathematically one of the simplest programs a computer can run: subtract the current timestamp from a target deadline and draw an arc. Yet many desktop and handheld timers draw more power over a forty-five-minute session than an audio player.

## Where wasted milliwatts go

When a timer runs inside a 60 Hz or 120 Hz frame callback, the GPU composites an almost identical radial ring 270,000 times during a single 75-minute work block — even when the arc moved by less than a tenth of a subpixel. Worse, wall-clock `setInterval(1000)` timers drift across system suspend cycles.

## Monotonic deadlines + 1 Hz vector steps

In {{site.name}} 2.4, pressing **Start** does three small things:

1. Reads the kernel's monotonic nanosecond clock (`CLOCK_MONOTONIC`) and records `deadline = now + duration` alongside an ISO wall-clock recovery entry in `config.toml`.
2. Schedules a single operating-system alarm for `deadline` so the completion chime fires accurately even if the display powers down completely.
3. While — and only while — the window is unobscured on screen, sleeps until the next integer second boundary (`1000 - (elapsed_ms % 1000)`) and updates a single SVG `stroke-dashoffset` attribute.

On a five-year-old arm64 handheld, resident memory stays under 5 MB and average CPU utilization across a forty-five-minute session measures `0.02%`. Quiet software should be quiet down to the silicon.
