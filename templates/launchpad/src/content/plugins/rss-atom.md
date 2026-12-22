---
name: RSS & Atom
packageName: "@anvil/rss-atom"
category: Core
version: "1.2.4"
sizeKb: 22
author: Anvil Core Team
installCmd: "anvil plugin add rss-atom"
summary: "Emits validated RSS 2.0 and Atom 1.0 syndication feeds with sanitized full-HTML payloads and absolute asset URL rewriting."
capabilities:
  - "fs:read(dist)"
  - "fs:write(dist/**/rss.xml)"
  - "net:none"
configToml: |
  [plugins.rss-atom]
  collections = ["blog", "releases"]
  max_items = 40
  full_content = true
  format = ["rss2", "atom1"]
featured: false
order: 3
---

## Syndication without broken relative URLs

Feed readers parse HTML fragments outside your site origin, which breaks root-relative links like `/plugins/image-avif/` or `/_img/chart.avif`. `@anvil/rss-atom` rewrites every relative anchor and media attribute inside `<content:encoded>` against your canonical site origin at pack time.

## Validation guarantees

1. Strips interactive `<script>` tags and inline event handlers from syndicated payloads while preserving syntax-highlighted `<pre><code>` blocks.
2. Formats publication timestamps strictly in RFC 3339 (Atom) and RFC 822 UTC (RSS 2.0).
3. Deduplicates `<guid isPermaLink="true">` identifiers across build runs so feed readers never show duplicate unread entries after minor typo fixes.
