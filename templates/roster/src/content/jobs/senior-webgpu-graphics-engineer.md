---
code: DS-105
title: Senior WebGPU Graphics Engineer
summary: Build anti-aliased vector polyline pipelines, spatial spatial-index picking, and 120fps sheet-metal nesting previews in Rust and WebGPU.
company: kestrel-craft
discipline: engineering
level: Senior
workMode: Remote
locationNote: Remote · Europe & East Coast Americas (UTC-5 to UTC+3)
salaryMin: 160000
salaryMax: 190000
equity: 0.15% – 0.25% early-exercise options
utcMin: -5
utcMax: 3
teamCoreStartUtc: 11
teamCoreEndUtc: 19
minOverlapHours: 4
pinned: false
posted: 2026-12-16
validThrough: 2027-02-16
applyUrl: https://careers.example.org/kestrel-craft/ds-105
stack:
  - Rust
  - WebGPU / WGSL
  - WebAssembly
  - Computational Geometry
  - TypeScript
rituals:
  - Frame-time regression benchmark bot on every pull request
  - Four-hour core overlap (13:00–17:00 UTC) with quiet mornings
  - Direct monthly shop-floor sessions with CNC and laser operators
benefits:
  - Location-independent salary scale ($160k–$190k base)
  - Four-day summer weeks throughout July and August
  - $2,500 hardware allowance for multi-GPU test machines
  - 28 days paid holiday plus public holidays
process:
  - step: Intro chat with CTO
    duration: 25 minutes
    detail: Talk through graphics pipelines you have shipped and confirm UTC-5..UTC+3 overlap.
  - step: Paid shader / geometry work sample ($400 honorarium)
    duration: 3 hours async
    detail: Implement miter-join line expansion or spatial R-tree hit testing on a small starter harness.
  - step: Live code walkthrough & profiling session
    duration: 75 minutes
    detail: Inspect GPU frame captures together and explore precision vs memory trade-offs.
  - step: Written offer within 48 hours
    duration: 2 days
    detail: Transparent base, option grant percentage, and strike valuation included upfront.
---

Drawing crisp, zoom-invariant hairlines, arcs, and dimension leaders across a 500,000-entity mechanical assembly in a browser requires careful GPU instancing and floating-point camera-relative coordinates. You will work directly alongside our CAD kernel engineers and Principal Design Systems Architect.

## Key problems on your desk

- **Camera-relative precision:** Eliminate jitter at sub-micron zoom levels by splitting double-precision world coordinates on the CPU/Wasm boundary before feeding WGSL vertex buffers.
- **Instant spatial picking:** Keep hover-snap previews under four milliseconds even on dense nested perforated sheet layouts running on integrated laptop GPUs.
- **Crisp analytical anti-aliasing:** Render hairline geometry, hatch patterns, and selection halos that look razor-sharp across standard 96-DPI shop monitors and HiDPI retina displays alike.
