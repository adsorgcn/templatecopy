---
title: Kernel deadline alarms & local two-tone sine chime synthesis
version: 1.9.0
codename: Plumbline
date: 2026-02-14
summary: Replaced user-space polling timers with native kernel deadline alarms and synthesized a warm two-tone acoustic chime in 1.2 KB of integer DSP code.
kinds: [improved, fixed]
screen: dial
specimenLabel: KERNEL DEADLINE ALARM
specimenValue: 1 HZ REDRAW · SLEEP SAFE
---

Our final 1.x release eliminated the last bundled audio asset and moved session completion alerts onto native operating-system deadline timers.

## Synthesized acoustic bell

- Instead of shipping compressed audio files, {{site.name}} synthesizes a gentle 440 Hz + 660 Hz exponentially decaying harmonic chime directly into a 16-bit PCM buffer right before playback.
- Respects system silent switches and headphone output routing without holding an open audio stream while the timer counts down.

## Fixes

- Fixed daylight theme contrast on secondary shortcut badges so every readout exceeds 6.0:1 against pebble surfaces.
- Resolved a rare timezone offset bug on the night of daylight-saving transitions.
