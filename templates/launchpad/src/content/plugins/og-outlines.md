---
name: OG Outlines
packageName: "@anvil/og-outlines"
category: Pro
version: "2.0.2"
sizeKb: 64
author: Anvil Pro Suite
installCmd: "anvil plugin add og-outlines --pro"
summary: "Renders per-page 1200x630 PNG social share cards from vector glyph outlines in 3.8 ms per card with zero system font dependencies."
capabilities:
  - "fs:read(src/fonts)"
  - "fs:write(dist/og)"
  - "license:pro"
configToml: |
  [plugins.og-outlines]
  template = "machined-telemetry"
  headline_font = "src/fonts/space-grotesk-600.woff"
  mono_font = "src/fonts/fira-code-500.woff"
  accent = "#3CE08D"
featured: true
order: 8
---

## Why headless browser screenshots fail in CI

Spinning up a 400 MB headless browser container just to screenshot 300 social cards turns a 40-millisecond static build into a four-minute CI bottleneck—and still renders slightly different font hinting depending on which host OS image ran the job.

## Pure outline rasterization

`@anvil/og-outlines` parses your project's `.woff` font tables directly inside WASI linear memory, converts each page's title and readout metadata into exact cubic Bézier `<path>` outlines, and rasterizes crisp `1200×630` PNG cards in parallel across all worker threads.

- **Throughput:** 312 unique social cards rendered and Zopfli-compressed in `1.18 seconds` cold (`0.0 ms` on cache hit via `--cache-remote`).
- **Bitwise reproducibility:** identical pixel buffers on Linux x64, Linux arm64 and workstation builds.

> Included in **Anvil Pro Solo**, **Team Commercial** and **Enterprise SLA** licenses.
