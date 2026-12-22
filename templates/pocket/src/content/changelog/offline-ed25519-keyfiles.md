---
title: Offline Ed25519 license keyfiles & air-gapped activation
version: 2.0.0
codename: Gnomon
date: 2026-04-09
summary: Sundial 2.0 introduces permanent offline .lic keyfiles signed with Ed25519 so Lifetime Key owners never depend on an activation server staying online.
kinds: [new, security]
screen: plaintext
specimenLabel: OFFLINE .LIC VERIFICATION
specimenValue: ED25519 · AIR-GAP READY
---

When you buy a tool outright, your copy should keep unlocking on a fresh machine ten years from now even if our domain no longer resolves. Version 2.0 replaces online license checks with self-contained cryptographic keyfiles.

## How `.lic` verification works

- Every **Lifetime Key** purchase delivers a 380-byte human-inspectable `.lic` file containing your license ID, major version entitlement (`2.x`), issue date and an Ed25519 signature.
- {{site.name}} verifies the signature locally against the public key compiled into the binary — zero outbound HTTP calls, zero hardware fingerprinting and zero background license pings.
- Back up `sundial-lifetime.lic` alongside your Markdown vault and drop it into `~/Sundial/` on up to five personal machines.

## Security & packaging

- Published reproducible build scripts and signed SHA-256 digests for all five platform packages.
- Dropped resident idle RAM on 64-bit desktop builds below 5 MB.
