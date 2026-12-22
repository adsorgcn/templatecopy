---
name: Search Index
packageName: "@anvil/search-index"
category: Community
version: "1.1.1"
sizeKb: 44
author: Priya Nair
installCmd: "anvil plugin add search-index"
summary: "Compiles a compressed finite-state prefix search index and 4.2 kB client decoder for instant offline documentation search."
capabilities:
  - "fs:read(dist)"
  - "fs:write(dist/_search)"
  - "net:none"
configToml: |
  [plugins.search-index]
  selector = "main article, main [data-searchable]"
  exclude_selectors = ["nav", "footer", "[data-no-index]"]
  shard_threshold_pages = 500
  stemming = "english-porter2"
featured: true
order: 5
---

## Instant search without third-party SaaS scripts

Most documentation sites ship a third-party search widget that opens external telemetry connections on every keystroke. `@anvil/search-index` builds a compact finite-state transducer (FST) directly inside `dist/_search/` during your static build.

## Footprint benchmarks

| Site size | Raw HTML | Index payload (gzip) | Client query latency |
| --- | --- | --- | --- |
| 80 pages | 1.9 MB | 18.4 kB | 0.4 ms |
| 312 pages | 7.4 MB | 27.9 kB | 0.7 ms |
| 2,400 pages (sharded) | 54.0 MB | 31.2 kB initial + 14 kB/shard | 1.6 ms |

## Privacy & offline behavior

The generated reader fetches shards from your own origin only when the visitor focuses the search input, making it compliant with strict `default-src 'self'` Content Security Policies.
