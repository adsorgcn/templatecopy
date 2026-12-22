---
name: Sitemap Seal
packageName: "@anvil/sitemap-seal"
category: Core
version: "1.3.0"
sizeKb: 19
author: Anvil Core Team
installCmd: "anvil plugin add sitemap-seal"
summary: "Generates partitioned XML sitemaps with content-derived lastmod timestamps and automatic placeholder-domain crawl protection."
capabilities:
  - "fs:read(dist)"
  - "fs:write(dist/sitemap*.xml)"
  - "net:none"
configToml: |
  [plugins.sitemap-seal]
  canonical_base = "https://docs.example.org"
  exclude = ["/404/", "/drafts/*"]
  partition_size = 25000
  derive_lastmod = "merkle-content"
featured: true
order: 2
---

## Why content-derived timestamps matter

Naive sitemap generators stamp every URL with the wall-clock time of the latest CI run, signaling false churn to crawlers on pages whose prose never changed. `@anvil/sitemap-seal` hashes the normalized text body of each route and updates `<lastmod>` only when the underlying document digest changes.

## Key behaviors

- **Trailing-slash normalization:** enforces directory-format canonical URLs matching your `anvil.toml` routing table.
- **Staging safety gate:** if `canonical_base` still points at `example.com` or `localhost`, the module suppresses sitemap indexing directives and logs a build notice.
- **Automatic index partitioning:** sites exceeding `partition_size` routes automatically split into `sitemap-0.xml`, `sitemap-1.xml` and a root `sitemap-index.xml`.
