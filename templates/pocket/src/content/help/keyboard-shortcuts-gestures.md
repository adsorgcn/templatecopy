---
title: Keyboard chords, rotary dial gestures & CLI hooks
description: Complete reference for single-key desktop navigation, touch bezel gestures on handsets and slates, and terminal status-bar commands.
category: Controls & shortcuts
order: 4
updated: 2026-12-10
readout: INPUT · KEYBOARD & TOUCH
---

Every action in {{site.name}} can be driven without lifting your hands from a hardware keyboard — or operated one-handed with your thumb on a pocket handset.

## Desktop & hardware keyboard shortcuts

| Shortcut | Action |
| --- | --- |
| `1` / `2` / `3` / `4` | Switch between Today, Focus Dial, Streak Ledger and Plaintext |
| `⌘K` or `Ctrl+K` | Summon quick-capture bar from anywhere |
| `Space` | Toggle checkbox on Today, or start / pause Focus Dial |
| `[` and `]` | Step dial duration down or up by 5 minutes |
| `⌘M` or `Ctrl+M` | Toggle live split-pane Markdown inspector |
| `R` | Mark today as an intentional rest ring |

## Handset & Pocket Slate touch gestures

- **Drag bezel rim**: Slide your thumb clockwise or counter-clockwise around the radial ring to set any duration from `05:00` to `120:00` with 5-minute detents.
- **Swipe right on task**: Marks an item complete and logs a timestamp.
- **Two-finger horizontal swipe (Slate)**: Pins the raw `.md` file pane beside the active tab.

## Terminal CLI status hook

On desktop workstations and portable tarball installs, calling `sundial status --short` prints `24:10 · Draft acoustic enclosure` (or exits quietly when idle) so window-manager status bars and multiplexers can display your active timer with zero daemon overhead.
