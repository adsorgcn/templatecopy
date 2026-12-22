---
issueCode: DSP-2026-09
title: "Open-Sourcing Our Revision-3 Solar Dissolved-Oxygen Buoy at $2.75 per Station-Day"
description: "Full bill of materials, LiFePO4 winter power budget, and two-point optical calibration protocol for our 19 autonomous CC0 LoRaWAN water-quality buoys."
date: 2026-09-24
author: Soren Lindqvist
authorRole: Open Telemetry & Hardware Steward
basin: Northfork Weir
tags:
  - CC0 Hardware
  - Optical DO
  - LoRaWAN
plate: telemetry-buoy
readingMinutes: 8
featured: false
draft: false
---

## Breaking the $9,000 Proprietary Water-Sonde Barrier

Commercial multi-parameter river telemetry stations routinely cost `$7,500–$11,000` per unit plus recurring cellular SaaS subscriptions that lock raw readings behind vendor terms of service. For small watershed trusts and parish river associations, that pricing limits continuous monitoring to one or two main-stem gauges while tributary pollution events go unseen.

Over the past three seasons, our volunteer instrumentation group refined the **Revision-3 Commons Buoy** — an open-hardware optical luminescent dissolved-oxygen, temperature, and nephelometric turbidity node built for `$1,180` in off-the-shelf industrial parts and operated for **$2.75 per station-day** including quarterly calibration standards.

## Key Engineering Revisions in v3.0

1. **Copper-Mesh Bio-Fouling Guard:** Replaced motorized mechanical wipers (our #1 power and seal failure point in v2) with a passive perforated copper-alloy optical shroud that suppresses algal film growth for 95+ days in summer eutrophic conditions.
2. **18-Day Dark-Winter LiFePO4 Reserve:** Upgraded to a cold-rated `24 Ah LiFePO4` pack with low-temperature charge protection, keeping 15-minute LoRaWAN transmissions uninterrupted through December fog weeks.
3. **Signed Ed25519 CC0 Packets:** Each gateway timestamps and signs raw sensor payloads so downstream researchers can verify provenance while redistributing data freely under `CC0 1.0`.

Gerber files, KiCad schematics, CNC hull drawings, and firmware are published at [Commons Buoy v3 Hardware Repository](https://code.example.org/watershed-trust/buoy-v3).
