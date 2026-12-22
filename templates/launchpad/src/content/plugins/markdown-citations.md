---
name: Markdown Citations
packageName: "@anvil/markdown-citations"
category: Community
version: "0.9.4"
sizeKb: 31
author: Soren Lindqvist
installCmd: "anvil plugin add markdown-citations"
summary: "Bidirectional footnote graph compiler, specification callout blocks and cross-document section number verification."
capabilities:
  - "fs:read(src/content)"
  - "net:none"
configToml: |
  [plugins.markdown-citations]
  verify_backlinks = true
  callout_kinds = ["NOTE", "TIP", "WARNING", "SPEC"]
  number_headings = false
featured: false
order: 4
---

## Built for technical manuals and RFCs

Long-form engineering essays and protocol specifications accumulate broken footnote markers and stale cross-page heading links over time. `@anvil/markdown-citations` extends the Markdown AST stage with compile-time citation checking.

## Features

- **Zero-orphan footnotes:** fails the build with file and line coordinates when a `[^ref]` marker lacks a definition or when a definition is never cited.
- **Accessible back-references:** emits `aria-label="Back to reference 1"` on return glyphs and assigns deterministic `#fn-1` anchors.
- **Admonition callouts:** transforms `> [!SPEC]` and `> [!WARNING]` blockquotes into semantic `<aside>` landmarks styled purely via CSS custom properties.
