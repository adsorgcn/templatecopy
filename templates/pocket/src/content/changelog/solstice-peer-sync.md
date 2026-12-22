---
title: Sub-millisecond radial dial & encrypted peer folder sync
version: 2.4.0
codename: Solstice
date: 2026-12-10
summary: Rewrote the SVG radial dial around monotonic hardware deadlines and added chunked XChaCha20-Poly1305 peer folder sync across handsets, slates and workstations.
kinds: [new, improved, security]
screen: dial
specimenLabel: MONOTONIC DIAL + E2EE RELAY
specimenValue: 0.02% CPU · XChaCha20
---

Version 2.4 — codenamed **Solstice** — pairs our lowest-power timer loop yet with an optional zero-knowledge peer relay for users who carry {{site.name}} across multiple machines.

## Monotonic radial dial

Earlier releases woke the UI thread four times a second while the Focus Dial window was visible so the outer ring felt fluid. On e-paper and older handheld panels, those extra redraws spent power nobody asked for.

- **1 Hz vector redraw**: When the dial runs in the foreground, {{site.name}} computes arc geometry exclusively on whole-second boundaries from the kernel's monotonic clock.
- **Zero-drift sleep recovery**: Closing a laptop lid or locking a handset suspends rendering completely; waking the screen snaps the radial arc directly to `deadline_ns - now_ns` with zero accumulated drift.
- **Tactile rim scrubbing**: Dragging the outer bezel ring now snaps cleanly to 5-minute detents while holding `Shift` steps in single-minute increments.

## Chunked XChaCha20-Poly1305 peer sync

If you prefer not to run your own network share, Pro Annual and Lifetime Key holders can now pair devices directly by scanning an ephemeral Ed25519 key QR code.

- Every `YYYY-MM-DD.md` file is compressed and sealed locally with a fresh 192-bit nonce before leaving your device.
- File names, YAML frontmatter tags and task lines are encrypted end-to-end; the relay sees only content-addressed ciphertext blocks and rotating mailbox hashes.
- Concurrent edits on an airplane handset and an office desktop merge line-by-line by timestamp without creating `.conflict` duplicates.

## Fixes & smaller details

- Fixed a layout jitter at 320 px widths when a long `#project-tag` wrapped beside the minute badge.
- Added `sundial verify` to the portable archive CLI so scripts can validate all YAML headers across an entire year folder.
