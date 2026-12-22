---
title: Optical Sizing from 9pt Agate to 144pt Broadsheet
description: Why scaling a single outline across sixteenfold size jumps ruins hairlines, and how a continuous opsz axis restores press warmth.
date: 2026-12-12
author: anselm-vane
codepoint: "AXIS · OPSZ 9–144"
artVariant: bezier-a
readingNote: Specimen Essay No. 14 · Optical Masters & Bezier Ratios
featured: true
draft: false
---

When punchcutters cut metal type by hand, a 6-point agate font and a 72-point poster titling font of the "same" family shared almost no proportional measurements. The 6-point punch had thicker hairlines, looser sidebearings, wider bowls and a taller x-height so damp rag paper could drink the ink without closing the counters.

Digital vector outlines erased that craft overnight. Scale a single high-contrast display master down to 13 pixels on a laptop screen and its `18-unit` hairlines vanish into grey shimmer; scale a sturdy text cut up to `96px` in a hero banner and its serifs look clumsy and club-footed.

## What Actually Changes Along `opsz`

In [Broadsheet Variable Serif](/catalog/broadsheet-serif/), moving the optical-size axis from `9` to `144` alters four structural ratios simultaneously:

1. **Hairline-to-Stem Contrast:** At `opsz 9`, horizontal crossbars and serifs hold `46 units` against `108-unit` stems (`1 : 2.35`). At `opsz 144`, hairlines slim down to `16 units` against `134-unit` stems (`1 : 8.3`).
2. **X-Height Elevation:** Body text at `opsz 12` keeps an elevated `534 UPM` x-height for effortless word-shape recognition, while `opsz 144` drops x-height to `492 UPM` for stately capital proportions.
3. **Sidebearing Air:** Micro sizes add `+22 units` of breathing room on each sidebearing so adjacent vertical stems never fuse together.
4. **Bracket Radius:** Terminal fillets tighten at display sizes so acute italic serifs stay crisp rather than bulbous.

```css
/* Let the browser match optical size to computed font-size automatically */
.editorial-headline {
  font-family: 'Fraunces Variable', Georgia, serif;
  font-optical-sizing: auto;
  font-size: clamp(2.4rem, 5vw, 4.75rem);
  letter-spacing: -0.028em;
}
```

## Auditing Master Compatibility

Interpolating across large contrast jumps requires identical point counts and handle ratios on every contour. Before compiling our variable masters, we run every glyph through [BezierBench Contour Inspector](https://tools.example.org/bezierbench) to catch kinked inflection tangents, and check printed broadsheet proofs under a [LoupeGrid 10x Linen Tester](https://print.example.org/loupegrid) *(partner tool links)*.

> Optical sizing is not an embellishment bolted onto a finished font — it is the admission that human eyes do not scale linearly.
