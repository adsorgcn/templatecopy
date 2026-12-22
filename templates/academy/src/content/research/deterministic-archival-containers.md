---
monographNo: "HI-MONO-2025-09"
title: "Deterministic Archival Containers for Twenty-Year Computational Reproducibility"
subtitle: "Bit-identical numerical solver verification and static monograph preservation protocols"
authors:
  - "Nadia Solothurner"
  - "Anselm Vonderach"
lab: "Folio Wing — Open Monograph Press"
journal: "Helvetia Technical Monographs"
volume: "Monograph Series No. 59, pp. 1–40"
year: 2025
date: "2025-11-22"
doi: "10.5555/hi.2025.09"
pages: 40
license: "CC BY 4.0 Open Monograph"
plate: "seal"
keywords:
  - "Computational Reproducibility"
  - "Deterministic Builds"
  - "Open Academic Press"
  - "Archival Preservation"
abstract: "Computational monographs frequently become irreproducible within five years due to floating-point non-associativity, ephemeral dependency registries, and dynamic web viewer bit-rot. We document the Folio Wing preservation standard used across all Helvetia Institute theses: content-addressed source dependency graphs, binary64 floating-point deterministic thread scheduling, and zero-dependency static HTML/PDF monograph editions verifiable via cryptographic manifest."
bibtex: |
  @techreport{solothurner2025deterministic,
    author      = {Solothurner, Nadia and Vonderach, Anselm},
    title       = {Deterministic Archival Containers for Twenty-Year Computational Reproducibility},
    institution = {Helvetia Institute of Computation \& Spatial Systems},
    number      = {HI-MONO-2025-09},
    pages       = {1--40},
    year        = {2025},
    doi         = {10.5555/hi.2025.09}
  }
apa: "Solothurner, N., & Vonderach, A. (2025). Deterministic archival containers for twenty-year computational reproducibility (Monograph No. HI-MONO-2025-09, pp. 1–40). Helvetia Institute Open Press. https://doi.org/10.5555/hi.2025.09"
artifactUrl: "https://archive.helvetia-demo.example.org/records/hi-mono-2025-09"
featured: false
draft: false
---

## 1. Why Computational Papers Decay Faster Than Printed Folios

While acid-free rag paper printed in 1890 remains legible without electricity, modern computational supplements routinely fail to compile thirty-six months after publication. Unpinned transitive packages, network calls during build steps, and non-deterministic parallel reductions erode scientific auditability.

## 2. The Folio Wing Three-Layer Archive Standard

Every dissertation and technical monograph accepted by Helvetia Institute is sealed into three self-contained artifacts:

1. **Zero-CDN Archival Web & Print Folio**: Self-hosted typography, inline vector schematics, and plain semantic HTML readable offline for decades.
2. **Hermetic Source Tarball**: Every compiler, mesh library, and dataset pinned by SHA-256 digest with zero network access permitted during audit execution.
3. **Deterministic Reduction Manifest**: Bitwise output checksums verified across two independent processor architectures prior to DOI assignment.
