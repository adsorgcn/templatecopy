---
code: DS-107
title: Senior Realtime DSP & Rust Engineer
summary: Build lock-free audio packet schedulers, PTP clock recovery, and EBU R128 loudness meters for networked live-broadcast routing nodes.
company: tideway-audio
discipline: engineering
level: Senior
workMode: Hybrid
locationNote: Hybrid Copenhagen or Remote Europe & Asia (UTC-1 to UTC+8)
salaryMin: 145000
salaryMax: 175000
equity: Annual December profit-share (8–12% of base)
utcMin: -1
utcMax: 8
teamCoreStartUtc: 7
teamCoreEndUtc: 15
minOverlapHours: 4
pinned: false
posted: 2026-12-14
validThrough: 2027-02-14
applyUrl: https://careers.example.org/tideway-audio/ds-107
stack:
  - Rust
  - C++20
  - Linux PipeWire
  - AES67 / PTPv2
  - SIMD
rituals:
  - Protected four-hour Europe–Asia bridge (08:00–12:00 UTC)
  - Remote KVM & oscilloscope access to 12 hardware broadcast racks
  - Paid four-week sabbatical every fourth year
benefits:
  - $2,800 studio monitor and home acoustic treatment allowance
  - 30 days paid annual vacation plus national holidays
  - Annual cash profit-share dividend paid every December
  - Relocation support to Copenhagen optional, never required
process:
  - step: Audio systems intro call
    duration: 30 minutes
    detail: Meet our Principal DSP Engineer to discuss realtime audio experience and timezone fit.
  - step: Paid ring-buffer / jitter exercise ($350 honorarium)
    duration: 2.5 hours async
    detail: Diagnose allocation and lock-contention hazards in a compact 48kHz packet receiver in Rust.
  - step: Hardware-in-the-loop pairing
    duration: 75 minutes
    detail: Run your patch against a live rack in Copenhagen via remote SSH analyzer.
  - step: Written offer within 3 business days
    duration: 3 days
    detail: Full base + profit-share history documented in writing.
---

Broadcast studios moving off legacy SDI and MADI hardware need software routing nodes that never allocate on the audio thread, survive switch failover without an audible click, and lock within sub-microsecond Precision Time Protocol bounds.

## What you will work on

- **Zero-allocation audio graph:** Evolve our Rust realtime audio worker running under `SCHED_FIFO` on Linux so dynamic crosspoint fades and parametric EQ stages run within deterministic 250-microsecond budgets.
- **WAN contributor resilience:** Improve adaptive jitter buffering and packet-loss concealment for remote journalists connecting over unpredictable hotel or cellular links.
- **Automated loopback verification:** Expand continuous hardware soak tests that inject clock drift and network micro-bursts across our Copenhagen test racks every night.
