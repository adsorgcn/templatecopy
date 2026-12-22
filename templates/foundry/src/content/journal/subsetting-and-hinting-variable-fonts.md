---
title: Subsetting Variable WOFF2 Below 40 kB Without Losing OpenType Features
description: Practical unicode-range slicing, OpenType feature preservation and metric-matched local fallback descriptors for sub-second LCP.
date: 2026-11-09
author: anselm-vane
codepoint: "WOFF2 · SUBSET"
artVariant: mono-cell
readingNote: Specimen Essay No. 12 · Self-Hosted Webfont Performance
featured: false
draft: false
---

A full variable typeface covering 200+ Latin languages, IPA phonetics, fractions and box-drawing glyphs often weighs `110 kB` to `160 kB` even under Brotli-compressed `.woff2`. Self-hosting that entire master for an English-only marketing page wastes precious milliseconds before Largest Contentful Paint.

Yet aggressive subsetters frequently strip away the very OpenType tables (`liga`, `tnum`, `smcp`, `kern`, `GPOS`) that motivated licensing a real foundry typeface in the first place.

## Slice by `unicode-range`, Keep Layout Tables Whole

The cleanest strategy splits a variable master into two self-hosted `.woff2` slices — a `32–38 kB` **Core Latin** file preloaded in `<head>`, and an on-demand **Extended Latin & Symbols** file downloaded only when a page actually contains diacritics or technical glyphs:

```bash
# Example pipeline using Subsetter WOFF2 CLI (partner tool)
subsetter build broadsheet-variable.ttf \
  --out broadsheet-core.woff2 \
  --unicodes="U+0020-007F,U+00A0-00FF,U+2010-2026,U+2190-2199" \
  --keep-features="kern,liga,tnum,onum,smcp,frac,case"
```

We automate this exact two-slice build with [Subsetter WOFF2 CLI](https://tools.example.org/subsetter) *(partner link)* inside every **{{site.name}}** typeface download so you do not even have to run a build tool to deploy a `38 kB` headline face.

## Pairing Preloads with Metric-Matched Fallbacks

Even a `35 kB` local font takes 30–80 ms on a cold cache. Adding `size-adjust`, `ascent-override` and `descent-override` to a local fallback `@font-face` aligns line breaks before the variable `.woff2` swaps in — driving Cumulative Layout Shift (`CLS`) down to `0.000`.
