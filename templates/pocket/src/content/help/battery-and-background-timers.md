---
title: How zero-wake timers survive sleep and save battery
description: Why Sundial never holds a wake-lock during a focus block and how to ensure completion chimes fire reliably on aggressive power savers.
category: Controls & shortcuts
order: 6
updated: 2026-12-10
readout: POWER · < 0.03% IDLE CPU
---

Many cross-platform timer utilities burn battery because they run a bundled web engine firing sixty animation frames per second in the background just to decrement a counter.

## Monotonic deadline scheduling

When you start a 45-minute block at `09:00:00`, {{site.name}} writes a single `active_deadline` timestamp to disk and registers one kernel alarm wake for `09:45:00`:

- **Screen locked or minimized**: {{site.name}} enters `0%` CPU sleep. No background thread ticks.
- **Screen visible**: The SVG radial arc redraws strictly once per second (`1 Hz`), spending less than `0.03%` CPU on a ten-year-old dual-core machine.
- **Reboot resilience**: Even if your battery dies mid-session and you boot back up twenty minutes later, {{site.name}} reads `active_deadline` from `config.toml` and either resumes the remaining minutes or logs the completed block cleanly.

## Handheld battery-saver tips

On handsets with aggressive third-party background task killers, allow **Exact Local Alarms** for {{site.name}} in system permissions if prompted on your first timer block. That permission uses zero network access and guarantees your two-tone completion chime rings on the exact second even in deep sleep.
