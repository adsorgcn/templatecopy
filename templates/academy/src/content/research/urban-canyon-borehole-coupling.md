---
monographNo: "HI-MONO-2026-02"
title: "Multi-Resolution Finite-Volume Coupling for Urban Canyon Radiation & Borehole Storage"
subtitle: "Twelve-year empirical calibration across high-altitude municipal hydronic networks"
authors:
  - "Matteo Bregaglia"
  - "Nadia Solothurner"
lab: "Laboratory for Alpine & Urban Energy Meshes"
journal: "Annals of Spatial Computation"
volume: "Vol. 14, No. 2, pp. 49–102"
year: 2026
date: "2026-06-19"
doi: "10.5555/hi.2026.02"
pages: 54
license: "CC BY 4.0 Open Monograph"
plate: "quadrangle"
keywords:
  - "Urban Thermodynamics"
  - "Borehole Thermal Storage"
  - "Finite-Volume Solvers"
  - "District Decarbonization"
abstract: "Seasonal borehole thermal energy storage systems frequently underperform in dense alpine districts because conventional ground-loop sizing decouples subsurface heat diffusion from shortwave street-canyon trapping and facade longwave exchange. We formulate a conservative multi-rate finite-volume coupling scheme linking 15-minute radiative urban canyon fluxes with decadal subsurface borehole arrays. Calibrated against 12 years of continuous telemetry from Winterthur-Nord Quadrangle B, the solver reduces annual return-temperature root-mean-square error from 2.4 K to 0.38 K."
bibtex: |
  @article{bregaglia2026multiresolution,
    author  = {Bregaglia, Matteo and Solothurner, Nadia},
    title   = {Multi-Resolution Finite-Volume Coupling for Urban Canyon Radiation \& Borehole Storage},
    journal = {Annals of Spatial Computation},
    volume  = {14},
    number  = {2},
    pages   = {49--102},
    year    = {2026},
    doi     = {10.5555/hi.2026.02}
  }
apa: "Bregaglia, M., & Solothurner, N. (2026). Multi-resolution finite-volume coupling for urban canyon radiation & borehole storage. Annals of Spatial Computation, 14(2), 49–102. https://doi.org/10.5555/hi.2026.02"
artifactUrl: "https://archive.helvetia-demo.example.org/records/hi-mono-2026-02"
featured: true
draft: false
---

## 1. Bridging Fast Radiative Transients and Decadal Ground Loops

District energy models traditionally split along disciplinary boundaries: atmospheric physicists integrate radiative street-canyon fluxes at minute-scale steps, whereas geotechnical engineers simulate borehole fields using monthly aggregated heat-injection profiles.

In high-altitude towns experiencing crisp winter insolation alongside deep nocturnal radiative cooling, midday solar recovery from courtyard stone and south-facing timber glazing provides high-grade recharge opportunities missed by coarse monthly averages.

## 2. Multi-Rate Conservative Flux Partitioning

Our open-source solver partitions fast facade surface energy balances ($\Delta t = 60\text{ s}$) from implicit unstructured tetrahedral subsurface conduction ($\Delta t = 3600\text{ s}$) via an energy-conserving Robin boundary manifold across the hydronic heat-exchanger headers.

> "Sub-kelvin ground-loop accuracy requires treating the architectural courtyard and the bedrock beneath it as one continuous thermodynamic mesh."

## 3. Open Twelve-Year Benchmark Dataset

Alongside the monograph text, the Folio Press releases the complete anonymized twelve-year sensor archive (`2014–2026`) from Quadrangle B's 28-borehole field (180 m depth) under an open scientific data license at [Archive Record HI-2026-02](https://archive.helvetia-demo.example.org/records/hi-mono-2026-02).
