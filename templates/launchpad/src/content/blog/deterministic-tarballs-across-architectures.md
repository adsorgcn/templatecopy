---
title: "Byte-identical release tarballs across x86_64 and arm64 runners"
description: "Eliminating subtle non-determinism from parallel asset graphs, floating-point image kernels, archive headers and zstd compression frames."
date: 2026-09-07
author: callum-reid
tags:
  - "reproducibility"
  - "cryptography"
  - "releases"
diagram: merkle
readout: "SHA-256 // BITWISE IDENTICAL"
featured: false
---

Saying a static site bundler is "deterministic" is easy until you build the exact same source revision on an `x86_64` workstation and an `arm64` CI server, pipe both `dist.tar.zst` archives into `sha256sum`, and watch two completely different hashes come back.

Over the past year we hunted down every source of cross-architecture drift in {{site.name}} so `anvil sign --release` produces bitwise-identical output everywhere.

## Four places static builds silently diverge

### 1. Directory traversal order

`readdir()` returns entries in filesystem-dependent hash-tree order (ext4, xfs and tmpfs all differ). If a bundler assigns numeric chunk IDs in discovery order, asset filenames drift immediately. {{site.name}} sorts every discovered directory slice in canonical UTF-8 byte order before scheduling work.

### 2. Parallel hash-map iteration

Multi-threaded dependency graphs finish tasks in non-deterministic wall-clock order. Workers in {{site.name}} write into deterministic slot indices pre-assigned during the sorted path sweep, never into a shared concurrent map whose iteration order depends on thread arrival timing.

### 3. POSIX tar header leakage

Standard `tar` utilities record the build machine's `uid`, `gid`, username, sub-second `mtime` and extended `pax` attributes. Our built-in tar writer normalizes every header block:

```toml
# Enforced automatically by `anvil sign --release`
mtime = "1970-01-01T00:00:00Z"
uid = 0
gid = 0
uname = "root"
gname = "root"
mode_file = "0644"
mode_exec = "0755"
```

### 4. Multi-threaded compression frame boundaries

Naive parallel compressors split input streams wherever a worker finishes, producing slightly different frame headers across CPU core counts. {{site.name}} slices archive streams at fixed `256 KiB` deterministic block boundaries so `--threads 2` and `--threads 32` emit the exact same `.tar.zst` bytes and Merkle root.
