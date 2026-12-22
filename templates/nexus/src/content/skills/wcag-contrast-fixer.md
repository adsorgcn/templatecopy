---
title: "WCAG Contrast Fixer"
summary: "Computes perceptual contrast pairs across CSS custom properties and proposes minimal OKLCH lightness adjustments that preserve brand hue."
kind: "Skill"
category: "Web & Accessibility"
tier: "Free"
version: "1.3.1"
tokens: 310
sha256: "2d8f50a3b91e74c6d0238a9f15e6b7c890123456789abcdef0123456789a55d8"
publisher: "Skillloom Core Working Group"
verifiedPublisher: true
heroFeatured: true
featuredOrder: 4
updated: "2026-11-30"
toolName: "solve_contrast_tokens"
capabilities:
  filesystem: "workspace-write"
  network: "none"
  networkHosts: []
  secrets: []
inputParams:
  - name: "stylesheetPath"
    type: "string"
    required: true
    description: "Path to the CSS token file containing @theme or :root custom properties."
  - name: "targetLevel"
    type: "string"
    required: true
    description: "Minimum WCAG 2.2 luminance ratio target for body and UI tokens."
    enumValues: ["AA-4.5", "AAA-7.0"]
sampleArgs:
  stylesheetPath: "src/styles/global.css"
  targetLevel: "AAA-7.0"
trace:
  trigger:
    prompt: "Bring every secondary text token in global.css above 7:1 contrast without shifting hue."
    matchedRule: "css_token_contrast_solver"
    latencyMs: 10
  toolCall:
    callId: "call_2d8f_04"
    latencyMs: 21
    payload:
      tool: "solve_contrast_tokens"
      stylesheetPath: "src/styles/global.css"
      backgroundToken: "--color-rack (#0E1013)"
      evaluatedPairs: 9
  verdict:
    status: "PATCH_READY"
    latencyMs: 7
    output:
      passingPairs: "9/9"
      adjustedToken: "--color-pewter: #8891A0 -> #9AA3B2 (7.34:1)"
      hueDeltaDegrees: 0.0
prompts:
  - "Audit all text/surface token pairs in src/styles/global.css against WCAG AA and AAA thresholds."
  - "Adjust muted caption tokens to reach 5.0:1 contrast on dark card surfaces while preserving OKLCH chroma and hue."
  - "Check button foreground/background token contrast across hover and focus-visible states."
---

## Precision color math instead of guesswork

When asked to fix low-contrast dark-mode text, unguided coding agents often replace a curated warm slate or pewter palette with pure `#FFFFFF` or arbitrary washed-out greys. **WCAG Contrast Fixer** converts hex, RGB, and HSL tokens into perceptual OKLCH coordinates and solves for the smallest lightness delta (`ΔL`) that clears `4.5:1` (AA) or `7.0:1` (AAA) with zero hue drift.

## Capabilities & scope

- **Foreground/surface matrix**: Tests every semantic text token against base ground, raised card, and recessed input surfaces simultaneously.
- **Forced-colors check**: Flags active tab indicators and focus rings that rely solely on `background-color` or `box-shadow` instead of borders or outlines.
- **Minimal diff patch**: Modifies only the `@theme` or `:root` token declarations inside your designated stylesheet.
