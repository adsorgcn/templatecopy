---
title: "Vector Tide Lighting: Painting One Lock Chamber Across Two Four-Meter Shifts"
description: "How our custom 2D multi-plane renderer blends cold low-tide slate daylight into high-water brass lantern reflections without duplicating scene geometry."
date: 2026-11-18
dispatchCode: "DEVLOG // 04"
author: "Maren Holt"
authorRole: "Art Director & Architectural Illustrator"
readingTime: "6 min read"
diorama: "lock-station"
tags: ["Rendering", "Art Direction", "Tide System"]
featured: true
draft: false
---

Every room aboard **Tidal Lock Station No. 4** has to tell two contradictory stories. At **1.1m low tide**, the lock chamber feels cavernous, damp, and forensic: forty vertical feet of barnacle-crusted basalt exposed to cold estuary overcast. Six hours later, at **5.8m spring tide**, that same masonry vanishes underwater while warm oil lanterns turn the upper wheelhouse into an intimate brass observatory.

Early in pre-production at **Saltglass Interactive**, we tried painting separate day and night backgrounds for all twenty-eight station rooms. Within three weeks our asset budget doubled—and worse, every time our puzzle designer nudged a sluice ladder four pixels to the left, both paintings fell out of registration.

## Separating Architectural Ink From Illumination Masks

Instead of maintaining duplicate rasters, we rebuilt every room as a four-plane architectural diorama:

1. **Drafting Linework Plane**: High-resolution vector ink contours exported to signed-distance fields so brass rivets and vernier graduations stay razor-sharp from 800p handheld screens up to 4K desktop monitors.
2. **Material Albedo & Normal Map**: Hand-brushed gouache washes paired with a 2.5D bevel normal pass for dressed stone, oxidized copper, and oiled timber.
3. **Dynamic Waterline Clip Volume**: A real-time height plane driven directly by the harbor clock (`1.1m` to `5.8m`), applying refraction caustics below the surface and a wet-silt specular band along whatever masonry the receding tide just uncovered.
4. **Kelvin Lantern Emissive Channels**: Each brass window, oil sconce, and belfry shutter carries a tagged warm-amber mask (`#F2B84B`) that ramps smoothly as twilight settles over the reach.

```text
// Simplified harbor shader blend per fragment
float submergence = smoothstep(tideHeight - 0.08, tideHeight + 0.02, worldY);
vec3 litSurface   = mix(causticSubmergedInk, dryParchmentInk, submergence);
vec3 finalColor   = litSurface + lanternMask * lanternIntensity * vec3(0.949, 0.722, 0.294);
```

## Why Readable Contrast Trumps Murky Fog

Mystery games fail the moment a player misses an essential clue because atmospheric fog swallowed a silhouette. We locked a strict rule into our color grading LUT: primary interactive props and typography must maintain parchment-level luminance (`#F4EDD9`) against deep maritime dusk (`#0C141B`), while interactive levers and active clues reserve pure lantern gold (`#F2B84B`).

> When you flip the tide gauge in the field-guide preview on our home page, you are watching the exact state transition that drives Act II's lock-chamber investigation.

Next month we will share a breakdown of how floating timber pontoons dynamically bridge upper catwalks during the midnight spring surge. If you want to follow each dispatch automatically, subscribe via our [Devlog RSS Feed](/devlog/rss.xml) or inspect the live dioramas in the [World Field-Guide](/world/).
