---
title: "Capability Sandboxing for Local Protocol Servers"
description: "Why local MCP servers need explicit filesystem, network allowlist and environment-secret declarations before running on a developer workstation."
date: "2026-11-26"
author: "mara-voss"
tags: ["Zero Trust", "MCP Servers", "Security"]
diagram: "sandbox"
featured: false
draft: false
---

Installing an unaudited local tool server is equivalent to running an arbitrary shell script with your user account's ambient SSH keys, cloud credentials, and home-directory read permissions. Most developers would never pipe an unverified URL into `sh`, yet many paste opaque `"command": "npx"` entries into their editor host JSON files without checking whether the server needs network access at all.

## Ambient authority is the root vulnerability

A SQL syntax linter or CSS contrast solver has zero legitimate reason to read `~/.ssh`, inspect environment secrets, or open outbound HTTPS sockets. When a tool harness spawns every protocol server with full user privileges, a single compromised transitive package turns a formatting helper into an exfiltration channel.

## Four explicit capability axes in Manifest v2.4

Every listing in the {{site.name}} catalog declares a machine-verifiable `capabilities` block across four orthogonal axes:

1. **Filesystem (`none` | `read-only` | `workspace-write`)**: Scoped strictly to the active project root. Parent traversal (`..`) and dotfile credential directories are denied by default.
2. **Network (`none` | `allowlist`)**: Seven out of ten packages in our core catalog run completely `Offline-Safe`. Servers that query remote schemas must pin exact hostnames such as `specs.example.org`.
3. **Secrets (`string[]`)**: Environment variables are stripped to an empty map unless explicitly listed by name in the manifest and approved in the host config.
4. **Context Footprint (`<= 500 tokens`)**: Caps tool description payloads so rogue servers cannot flood the host's system prompt.

```json
{
  "capabilities": {
    "filesystem": "read-only",
    "network": "allowlist",
    "networkHosts": ["advisories.example.org"],
    "secrets": []
  }
}
```

## Translating manifests across five host profiles

Because terminal agents, JSON MCP hosts, and TOML harnesses express sandbox flags differently, {{site.name}} compiles a single audited capability block into each host's native configuration syntax—so security boundaries travel with the snippet you copy.
