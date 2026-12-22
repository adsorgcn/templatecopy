---
title: "Handheld 60 FPS Ink & Brass: Native Linux Deck Controls and Zero-DRM Packaging"
description: "Engineering crisp sub-pixel typography, full gamepad radial navigation, and self-contained offline installers across Windows, macOS, and Linux."
date: 2026-09-14
dispatchCode: "DEVLOG // 01"
author: "Elias Fen"
authorRole: "Lead Engine & Tools Programmer"
readingTime: "5 min read"
diorama: "bell-tower"
tags: ["Engineering", "Linux Handheld", "DRM-Free"]
featured: false
draft: false
---

Text-rich mystery games have a notorious habit of shipping tiny 11-pixel serif fonts that turn into unreadable gray mush on a seven-inch **Handheld Linux Deck** screen. From week one of **Clockwork Harbor**, we tested every dialogue ledger, tide table, and vernier schematic natively on handheld Linux hardware before signing off on desktop layouts.

## Three Rules for Handheld Investigation UI

1. **Independent UI Scale From 90% to 145%**: Every notebook card and caption box reflows dynamically without clipping or forcing horizontal scrollbars, using tabular monospace numerals (`Fira Code`) for depth gauges and timestamps.
2. **Direct Dual-Stick Vernier Manipulation**: Instead of emulating a slow virtual mouse cursor with a thumbstick, rotating the left stick turns brass hydrophone azimuth wheels directly with subtle detent rumble, while bumper buttons toggle between **1.1m Low-Tide** and **5.8m Spring-Tide** overlays in your case file.
3. **Sub-6-Watt Power Envelope**: By batching our vector ink layers and capping idle static frames when no water animation is active, handheld battery draw stays under 6.2W at a locked 60 FPS—good for nearly six hours of untethered sleuthing.

## Why Every Edition Ships DRM-Free

We believe an investigative game you purchase should still boot twenty years from now without phoning home to an authentication server. Every tier on our [Editions page](/editions/)—including the physical **Clothbound Lockkeeper Collector Box**—includes clean, checksummed offline archives for Windows (x64), macOS (ARM64 + x64 universal binary), and Linux (x64), backed by automatic local save backups in plain human-readable JSON.
