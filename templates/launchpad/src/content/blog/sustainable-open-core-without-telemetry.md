---
title: "Sustainable open-core licensing with offline Ed25519 keys"
description: "Why developer tools fail when license checks phone home in CI, and how we fund MIT open-source work with perpetual fallback .anvilkey files."
date: 2026-07-24
author: nadia-okafor
tags:
  - "open-core"
  - "licensing"
  - "ed25519"
diagram: ed25519
readout: "0.08 MS // OFFLINE VERIFY"
featured: false
---

Developer infrastructure has an awkward funding history. Purely volunteer projects burn out their maintainers, while venture-funded tools routinely bait-and-switch permissive licenses or inject mandatory cloud logins into local command-line tools.

When we formed {{company.legalName}}, we wrote three rules into our licensing architecture that cannot be overridden without breaking backward compatibility:

1. **The core CLI stays MIT forever.** Bundling, minifying, checking links and running WASI plugins must remain open-source, forkable and free for commercial websites.
2. **Zero phone-home network calls.** A build tool has no business opening outbound HTTPS connections during `anvil build`. If our license server went offline tomorrow, every customer's CI pipeline must keep green without a hiccup.
3. **Perpetual fallback ownership.** Paying for software should grant durable rights, not rent a kill-switch.

## Anatomy of an offline `.anvilkey`

When you purchase **Anvil Pro Solo** or **Team Commercial**, you receive a plain-text, human-auditable `.anvilkey` file (or single-line base64 token for `$ANVIL_LICENSE_KEY` in CI):

```toml
[license]
holder = "Kestrel Cloud Engineering"
tier = "team-commercial"
seats = 15
issued = "2026-11-01"
updates_until = "2027-11-01"
perpetual_fallback = true

[signature]
alg = "ed25519"
sig = "6f91e8c4a0d2...b73419e0"
```

At startup, {{site.name}} verifies `signature.sig` against the 32-byte Ed25519 public key compiled into the binary. Verification takes `0.08 milliseconds` and zero network packets. If a binary's release timestamp falls on or before `updates_until`, Pro features (`@anvil/edge-headers`, `@anvil/og-outlines` and `--cache-remote`) unlock immediately—forever.

That alignment keeps incentives honest: we only earn renewals next year if we ship engineering improvements worth upgrading for.
