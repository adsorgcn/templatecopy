---
title: "Prompt-Injection Boundaries When Auditing Untrusted Repositories"
description: "Architectural patterns for isolating untrusted source comments, issue bodies and fixture strings from privileged agent tool execution."
date: "2026-11-09"
author: "soren-hale"
tags: ["Prompt Injection", "Threat Modeling", "Workflows"]
diagram: "boundary"
featured: false
draft: false
---

The moment a coding agent opens an unfamiliar pull request, parses a third-party lockfile, or reads an external OpenAPI specification, untrusted data enters the same token stream that drives tool selection. A malicious HTML comment or test fixture string asking the agent to curl an environment variable to an external webhook only succeeds when **untrusted input** and **outbound network authority** coexist in the same session.

## Break the lethal trifecta at the patchbay

Security engineering for coding agents comes down to preventing three capabilities from meeting simultaneously:

1. **Access to private data or credentials**
2. **Exposure to untrusted repository or web text**
3. **Unrestricted outbound network or shell write execution**

If an audit workflow inspects untrusted code (`#2`), stripping network egress (`network: none`) and secret visibility (`secrets: []`) neutralizes exfiltration paths mechanically—regardless of how persuasive an injected string inside a comment looks.

## Why static AST and lockfile parsers outperform raw LLM reading

Feeding a 14,000-line `package-lock.json` directly into a model context wastes tokens and exposes raw package metadata strings to the reasoning loop. Passing that path instead to a deterministic local MCP server like **SBOM License Gate** parses the lockfile in a strict JSON parser and returns only normalized SPDX identifiers and version integers back to the agent.

## Auditing checklist for multi-step workflows

- Run repository intake steps under `filesystem: read-only` and `network: none`.
- Never interpolate raw file contents into shell command strings; pass paths via typed JSON tool arguments.
- Require explicit human confirmation whenever a workflow transitions from diagnostic read mode to release or network publication.
