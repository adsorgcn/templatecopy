---
title: "Why a 3.4 MB static binary beats 900 packages in ephemeral CI"
description: "Dependency sprawl taxes every cold CI container twice: first on the network, then on filesystem metadata locks. Here is what happens when you ship one musl binary."
date: 2026-10-19
author: maren-solberg
tags:
  - "ci-cd"
  - "architecture"
  - "supply-chain"
diagram: binary
readout: "3.4 MB // 0 TRANSITIVE DEPS"
featured: true
---

Look at the build log of a typical static documentation repository and you will rarely find the actual HTML compilation step in the top three slowest stages. Instead, 85% of wall-clock time disappears into restoring cache tarballs, unpacking 900 transitive packages across 42,000 tiny files, and resolving dynamic module paths at startup.

## The hidden `stat()` tax on virtualized CI disks

Ephemeral cloud runners attach network-backed block volumes where sequential throughput is decent, but small-file metadata operations (`open`, `fstat`, ` close`) carry high per-syscall latency. Extracting 40,000 script files just to minify 300 Markdown pages spends twenty seconds thrashing inode caches before user code executes a single instruction.

Compare that cold start with a single statically linked `musl` executable:

```sh
# 1. Fetch one 3.4 MB binary and verify its SHA-256 digest (0.18 s)
curl -fsSLO https://dl.example.org/anvil/v2.8.0/anvil-2.8.0-linux-x64.tar.gz
sha256sum -c anvil.sha256

# 2. Pack, minify, verify links and seal Ed25519 manifest (0.04 s)
./anvil build --minify --verify
```

## Smaller attack surface, simpler supply-chain audits

Every transitive dependency in your build pipeline inherits ambient access to your CI runner's environment secrets—deployment tokens, signing keys and object-storage credentials. Auditing 918 upstream maintainer accounts on every minor bump is unsustainable for lean engineering teams.

With {{site.name}}, the core executable has **zero runtime dependencies**, and optional extensions run inside capability-scoped WASI sandboxes that cannot read environment variables or open network sockets unless explicitly granted in `anvil.toml`.

| Pipeline metric | 918-package script toolchain | {{site.name}} static binary |
| --- | --- | --- |
| Cold CI setup + install | 24.6 s | 0.21 s |
| Files written to runner disk | 43,810 | 1 |
| Ambient env-var access for plugins | Unrestricted | Denied by default (`sandbox-strict`) |
| Cold build + link verification | 2.80 s | 0.059 s |
