---
name: Image AVIF
packageName: "@anvil/image-avif"
category: Core
version: "1.4.2"
sizeKb: 48
author: Anvil Core Team
installCmd: "anvil plugin add image-avif"
summary: "Parallel SIMD AVIF and WebP responsive image transcoder with deterministic content hashing and zero external system libraries."
capabilities:
  - "fs:read(src/assets)"
  - "fs:write(dist/_img)"
  - "net:none"
configToml: |
  [plugins.image-avif]
  widths = [480, 960, 1440]
  formats = ["avif", "webp"]
  quality = 78
  placeholder = "blurhash-svg"
featured: true
order: 1
---

## What this module does

`@anvil/image-avif` compiles raster assets referenced in HTML and Markdown into responsive `<picture>` elements backed by content-addressed AVIF and WebP variants. Because the encoder runs inside a capability-scoped WASI module with SIMD128 enabled, builds stay identical across developer laptops and ephemeral CI runners without installing native host imaging libraries.

## Pipeline integration

During the `resolve graph` phase, {{site.name}} hands discovered raster paths under `src/assets/` to the plugin worker pool. Each worker decodes the source buffer once, resizes across your configured breakpoint widths using a Lanczos-3 kernel, and writes immutable files such as `dist/_img/diagram.480w.9c4e1a2b.avif`.

- **Deterministic output:** identical input bytes and quality parameters always yield identical SHA-256 output digests.
- **Intrinsic dimensions:** width and height attributes are injected onto every `<img>` tag so layout shift stays at `0.000`.
- **Incremental cache:** unchanged source digests bypass re-encoding in under `0.2 ms`.

## Verification

Run `anvil check --links` after packing to confirm every generated `<source srcset>` entry resolves inside `dist/_img/` and every `<img>` carries a non-empty `alt` attribute.
