---
title: Activating your offline Ed25519 Lifetime .lic keyfile
description: Unlock Lifetime Key features permanently across up to five personal machines without internet access or online activation servers.
category: Licensing
order: 5
updated: 2026-12-10
readout: LICENSE · ED25519 · OFFLINE
---

When you purchase a **Lifetime Key** on the [Pricing](/pricing/) page, your receipt includes a downloadable `sundial-lifetime.lic` file (roughly 380 bytes of UTF-8 TOML signed with Ed25519).

## Activating on desktop or portable builds

1. Save `sundial-lifetime.lic` into your vault directory (`~/Sundial/sundial-lifetime.lic`) **or** drag the file directly onto any open {{site.name}} window.
2. {{site.name}} verifies the cryptographic signature locally against its embedded public key in under one millisecond.
3. The footer badge switches to `LICENSED · V2.X LIFETIME` — no internet connection is used during or after activation.

## Activating on Handset or Pocket Slate

- Tap **Settings → License Keyfile → Import .lic from Files** and select `sundial-lifetime.lic`, or scan the signed QR representation printed on your purchase receipt using your camera.
- If your devices are already linked via local folder sync or encrypted peer relay, placing `sundial-lifetime.lic` in the shared vault folder activates all linked personal machines automatically (up to five personal devices).

## Lost your keyfile?

Keep a copy of `sundial-lifetime.lic` alongside your vault backups. If you ever misplace it, email {{site.licenses}} from your purchase address and we will resend your signed keyfile promptly.
