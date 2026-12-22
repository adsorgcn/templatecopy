---
code: "WRK-2023-04"
year: "2022–2023"
yearSort: 2023
clientSystem: "Solstice Camera OS"
title: "Rotary-Detent Menu Grammar & Top-Plate OLED HUD"
summary: "Designed a zero-animation, spatial-memory menu architecture and dual-display exposure HUD for a digital medium-format field camera."
sector: "Optical Hardware & Embedded OS"
role: "Principal Embedded UI Designer"
duration: "7 months · Fixed-scope architecture"
outcomeMetric: "2-detent max depth"
outcomeDetail: "94% of field shooting parameters reachable within two physical thumb-wheel detents without leaving the viewfinder."
diagram: "camera-dial"
deliverables:
  - "4-column paged menu index with non-scrolling fixed slots"
  - "1-bit top-plate transflective memory-LCD bitmap typography"
  - "Dual rotary encoder + 4-softkey tactile interaction model"
  - "Field-glare & astrophotography red-shift display modes"
stack:
  - "C++ Canvas Primitives"
  - "1-Bit & 10-Bit OLED"
  - "Rotary Encoder HID"
  - "OpenType Vector Paths"
metrics:
  - label: "Menu Hierarchy Depth"
    value: "≤ 2 levels"
    context: "Eliminated 6-page scrolling lists in favor of fixed 6-slot pages"
  - label: "Input Latency"
    value: "< 8 ms"
    context: "Zero easing animations between physical dial click and frame paint"
  - label: "Muscle-Memory Recall"
    value: "94%"
    context: "Photographers located exposure & tether presets eyes-free after 2 days"
featured: false
order: 4
---

## Architectural Context

Camera firmware often suffers from two opposite mistakes: either thirty years of unpruned scrolling text menus, or smartphone-inspired swipe drawers that collapse when wearing leather gloves on a wet cliffside.

Solstice Camera's optical engineering team asked for an operating interface worthy of machined brass dials—one where every setting occupies a permanent spatial address.

## Structural Decisions

1. **Paged Index, Never Scrolling Lists**: Scrolling destroys spatial memory because item #4 drifts depending on where you came from. Every menu bank in Solstice Camera OS holds an invariant six-row grid mapped 1:1 to physical bezel keys.
2. **Zero Transition Easing**: When a mechanical thumb wheel clicks with a 15-degree spring detent, a 220ms ease-out slide feels broken and mushy. All state changes render on the exact next 120Hz VSync frame.
3. **Night-Vision & Daylight Parity**: Designed a high-legibility monochrome top-plate readout paired with a rear OLED system featuring a dedicated deep-red astrophotography mode that preserves dark adaptation.

## Outcome

Shipped in firmware v1.0 across the Solstice medium-format body line; reviewers cited the two-detent menu index as a benchmark for stripped-back instrument software.
