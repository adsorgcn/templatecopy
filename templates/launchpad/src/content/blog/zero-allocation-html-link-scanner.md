---
title: "Writing a zero-allocation HTML link scanner over mmap"
description: "How we verify 4,890 anchors, trailing slashes and cross-page fragment targets across 312 rendered HTML documents in 18.4 milliseconds with 7.2 MB of memory."
date: 2026-11-12
author: tomasz-kowal
tags:
  - "performance"
  - "link-scanner"
  - "systems"
diagram: mmap
readout: "18.4 MS // 0 HEAP ALLOCS"
featured: true
---

Most broken-link checkers treat static HTML verification as a headless browser problem: spin up a full DOM parser, construct hundreds of megabytes of heap-allocated element trees, serialize CSS selectors and walk every node on a single garbage-collected thread. For a 300-page documentation site, that ritual burns almost a full second of CPU time before checking a single target path.

When we built `anvil check --links` for {{site.name}}, we set a hard budget: **under 20 milliseconds cold** and **zero per-element heap allocations**.

## Why you do not need a DOM tree to verify links

A link and asset verifier only cares about five syntactic facts inside a static `.html` file:

1. Does `<html lang="...">` declare a valid language tag?
2. Is there exactly one `<h1>` element, a non-empty `<title>` and a `<meta name="description">` of sufficient length?
3. What byte slices appear inside `href="..."` and `src="..."` attributes (ignoring `<script>`, `<style>` and HTML comments)?
4. Which `id="..."` byte slices exist on the page so incoming `/guide/#install` fragment links can be proved valid?
5. Do external `https://` anchors carry `target="_blank"` and `rel="noopener"`?

Every single one of those questions can be answered in a single forward pass over a read-only `mmap` buffer using a 14-state byte automaton.

## Interning slices as 64-bit offsets instead of strings

Instead of copying attribute values onto the heap, each worker thread records compact 16-byte descriptors pointing directly into the memory-mapped file region:

```rust
#[repr(C)]
pub struct AttrSlice {
    pub doc_id: u32,      // index into mapped file table
    pub offset: u32,      // start byte inside mmap slice
    pub len: u32,         // byte length of href/id value
    pub flags: u32,       // bitmask: EXTERNAL | NOOPENER | BLANK | FRAGMENT
}
```

Because `AttrSlice` is plain `Copy` data, each worker appends descriptors into a pre-sized thread-local slab. Once all 312 files have been scanned (`5.4 ms` across 8 threads), an immutable open-addressed hash table of `(doc_id, id_hash)` pairs verifies every cross-page `#fragment` jump in `6.3 ms`.

## Measured results on 312 pages (4,890 links)

| Approach | Wall time (cold) | Peak RSS | Heap allocations |
| --- | --- | --- | --- |
| Full DOM parser + async queue | 960.0 ms | 214.0 MB | 318,400 |
| Streaming SAX parser | 142.0 ms | 46.5 MB | 29,100 |
| {{site.name}} mmap + SIMD byte table | 18.4 ms | 7.2 MB | 24 (thread slabs only) |

Fast verification changes developer habits. When a complete site audit finishes faster than a terminal blink, teams leave `--verify` turned on for every local save instead of discovering broken anchors after deployment.
