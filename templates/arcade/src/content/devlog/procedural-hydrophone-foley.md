---
title: "Procedural Hydrophone Foley: Synthesizing Submerged Chains and Brass Speaking Tubes"
description: "Designing a tactile underwater listening puzzle using resonant copper waveguide filters, wax-cylinder flutter, and real-time azimuth triangulation."
date: 2026-10-29
dispatchCode: "DEVLOG // 03"
author: "Corin Vale"
authorRole: "Audio Programmer & Composer"
readingTime: "5 min read"
diorama: "hydrophone"
tags: ["Audio", "Hydrophone", "Puzzle Design"]
featured: false
draft: false
---

Halfway through Act I of **Clockwork Harbor**, you step inside a cramped cedar booth bolted above the outer caisson sill. Inside sits the **Brass Hydrophone**: three submerged mica diaphragms piped upward through copper speaking tubes to a mechanical vernier wheel.

Rather than triggering pre-baked audio clips when the player clicks a hotspot, we wanted tuning the hydrophone to feel like operating a real nineteenth-century acoustic instrument—complete with water-column damping that changes between **1.1m low tide** and **5.8m spring tide**.

## Modeling Three Copper Waveguides

Every sound source in the outer estuary—anchor chains dragging across shingle, creaking caisson oakum, or an unlit diesel tender idling beyond the fog boom—is positioned in polar coordinates around Station No. 4. As you rotate the brass azimuth dial:

- **Inter-Horn Phase Delay**: Sound reaches each of the three submerged horns at slightly different millisecond offsets depending on bearing angle.
- **Tide-Depth Low-Pass Filtering**: At **1.1m low tide**, the upper horn breaches into open air, mixing wind and gull noise into the tube until you isolate the lower `-3.4m` diaphragm. At **5.8m spring tide**, forty-five tons of water submerge all three horns, silencing surface chop and extending underwater propagation range threefold.
- **Helmholtz Notch Resonators**: Players pull three calibrated brass slides to notch out 60Hz surf rumble so faint 38-RPM propeller beats become legible on the paper stylus trace.

## Accessibility Without Audio-Only Bottlenecks

Any puzzle built around sound must remain 100% solvable by deaf and hard-of-hearing investigators—or anyone playing muted on a **Handheld Linux Deck** during a commute.

Every hydrophone signal simultaneously drives an ink-needle marigram oscilloscope right beside the azimuth wheel. Propeller cadence, chain impacts, and vocal cadence each produce distinct geometric wave signatures, paired with descriptive mechanical captions that log directly into your case notebook.
