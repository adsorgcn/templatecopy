---
title: "Design tokens are engineering contracts, not visual suggestions"
description: "Why design systems collapse when tokens live only in illustration files, and how a single compiled W3C ledger eliminates drift between design and CSS."
date: 2026-11-28
author: "mireille-chenard"
tags:
  - "Design Systems"
  - "CSS Architecture"
  - "Accessibility"
plate: "token-grid"
drawingNo: "JRN-01"
featured: true
draft: false
---

## The quiet tax of manual transcription

Walk into almost any thirty-person software company and compare the primary surface border colour in their design canvases against the stylesheets actually running in production. You will rarely find one border colour. You will find seven: `#E2E0D8`, `#DFDDD4`, `#D5CFC2`, `rgba(0, 0, 0, 0.12)`, and three one-off hex codes pasted under deadline pressure eighteen months ago.

Nobody intended to fork the visual language. Drift accumulates because most organisations treat design tokens as **illustrative documentation** rather than **compiled contracts**. Whenever a human engineer has to inspect a rectangle on one screen and manually type a value into another file, entropy wins.

## Three layers, strictly separated

In every {{site.name}} design system sprint, we structure the token ledger in three explicit tiers — and forbid product components from reaching past the semantic layer:

1. **Primitive palette (`vellum-100`, `ink-950`, `vermilion-700`):** Raw measured pigment values and modular typographic ratios. Product templates never reference primitives directly.
2. **Semantic roles (`--color-surface-primary`, `--color-ink-muted`, `--color-border-heavy`, `--color-accent-redline`):** Intent-based contracts where contrast ratios are mathematically guaranteed. Because `--color-ink-muted` on `--color-surface-primary` is verified at `6.7:1` once at the semantic tier, every caption and timestamp across the product inherits WCAG AA compliance automatically.
3. **Component slots (`--table-header-bg`, `--loupe-thumb-fill`):** Introduced sparingly only when an interactive instrument requires isolated state theming without polluting global roles.

## Contrast and tabular alignment belong in the token spec

Most token schemas stop at colour hex codes and spacing multiples. In dense operational interfaces, two subtler tokens carry half the perceived craft:

```css
/* Semantic numeric & rule discipline */
:root {
  --rule-hairline: 1px solid var(--color-rule);
  --rule-structural: 2px solid var(--color-graphite);
  --numeric-ledger: tabular-nums lining-nums;
}
```

When tabular numerals and structural rule weights are codified alongside colour and type, financial tables, caliper sliders, latency badges and invoice summaries snap to a shared architectural grid without bespoke per-page CSS nudging.

## Make drift fail the build

Documentation that nobody reads on Friday afternoon cannot protect a system. The final deliverable of a token sprint is a lightweight twenty-line style check in continuous integration: raw hex literals, unapproved `border-radius` values and hardcoded pixel z-indices fail pull requests automatically, pointing the author to the exact semantic token to use instead. When the contract lives in the build pipeline, visual coherence stops requiring meetings.
