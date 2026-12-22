---
title: Syncing via local folders or encrypted peer relay
description: Keep your daily Markdown log identical across handsets, slates and desktops using either your own synced folder or zero-knowledge peer relay.
category: Files & sync
order: 2
updated: 2026-12-10
readout: SYNC · BYO FOLDER OR E2EE
---

Because {{site.name}} stores plain text files rather than an opaque database, you have two completely independent ways to keep multiple devices in step.

## Option A: Bring your own synced folder (Free Forever)

If you already sync files across machines over a local-area network tool or shared drive, simply point {{site.name}} at the same `Sundial/` directory on each device.

- Every write uses an atomic write-then-rename (`temp -> fsync -> rename`), preventing half-written files over flaky wireless links.
- When two devices append focus blocks while offline, {{site.name}} merges session lines chronologically by ISO timestamp on the next directory scan.

## Option B: Zero-knowledge peer relay (Lifetime Key & Pro)

When pairing a locked-down mobile handset with a workstation, running your own file daemon is not always convenient. Built-in peer relay pairs devices directly without accounts.

1. Open **Settings → Peer Relay** on your primary desktop or handset and generate a new 256-bit vault keypair.
2. On your second device, choose **Join Existing Vault** and scan the ephemeral pairing QR code displayed on screen (or paste the `sdkey1...` pairing string).
3. Both devices verify a four-word safety fingerprint and begin exchanging XChaCha20-Poly1305 encrypted file chunks.

Our relay holds ciphertext blocks for up to thirty days so an offline laptop catches up immediately when opened, while holding zero keys capable of reading filenames or task text.
