---
name: Edge Headers
packageName: "@anvil/edge-headers"
category: Pro
version: "2.1.0"
sizeKb: 36
author: Anvil Pro Suite
installCmd: "anvil plugin add edge-headers --pro"
summary: "Computes SHA-384 subresource integrity hashes, inline script CSP digests and immutable static routing header manifests."
capabilities:
  - "fs:read(dist)"
  - "fs:write(dist/_headers)"
  - "license:pro"
configToml: |
  [plugins.edge-headers]
  sri_algorithm = "sha384"
  hash_inline_scripts = true
  immutable_glob = "/_astro/*,/_img/*"
  frame_ancestors = "'none'"
featured: true
order: 7
---

## Commercial Pro security hardening

`@anvil/edge-headers` eliminates permissive `'unsafe-inline'` directives from static websites. After {{site.name}} seals your HTML and asset bundles, this Pro module computes cryptographic SHA-384 digests for every inline initialization script and external stylesheet, then writes a turnkey `_headers` policy file into `dist/`.

## Generated protections

1. **Subresource Integrity (SRI):** injects `integrity="sha384-..."` onto local and CDN-mirrored `<script>` and `<link rel="stylesheet">` tags.
2. **Hash-locked Content-Security-Policy:** assembles exact `'sha384-...'` allowlists for inline islands so injected third-party scripts cannot execute.
3. **Cache-Control partitioning:** pairs `max-age=31536000, immutable` on content-hashed assets with `no-cache` revalidation on HTML entrypoints.

> Requires an active **Anvil Pro Solo**, **Team Commercial** or **Enterprise SLA** `.anvilkey` license file. Verify offline activation with `anvil license status`.
