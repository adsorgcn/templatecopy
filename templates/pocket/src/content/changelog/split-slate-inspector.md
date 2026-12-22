---
title: Split-pane Markdown inspector for Pocket Slates and wide desktops
version: 2.3.0
codename: Equinox
date: 2026-10-22
summary: Turn a tablet landscape or widen your desktop window past 720 px to edit tasks on the left while inspecting live UTF-8 Markdown output on the right.
kinds: [new, improved]
screen: plaintext
specimenLabel: LIVE UTF-8 SPLIT INSPECTOR
specimenValue: 0.4 ms FSYNC · DUAL PANE
---

People who keep their {{site.name}} folder inside a larger plain-text notes directory asked for a way to see the exact `.md` file while checking off tasks and logging timer intervals.

## Container-aware dual-pane layout

Rather than burying raw text behind an export dialog, the **Plaintext** view can now dock beside **Today** or **Focus Dial** whenever the window container exceeds `720 px`.

- Toggling a task checkbox immediately rewrites `- [ ]` to `- [x]` with an atomic temp-file rename (`fsync` + `rename`) under 0.4 milliseconds.
- External edits made in your terminal text editor appear inside {{site.name}} within 30 milliseconds via native filesystem event descriptors.
- Added a one-keystroke `⌘M` chord (and a two-finger swipe on Pocket Slates) to pin or collapse the raw file pane.

## Improvements

- Preserved custom YAML frontmatter keys placed below `anchor`, `date` and `focus_min`, so personal billing scripts can attach `client:` or `invoice:` metadata safely.
- Reduced cold-start binary startup time on arm64 workstations from 24 ms to 11 ms.
