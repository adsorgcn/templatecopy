---
monographNo: "HI-MONO-2026-03"
title: "Developable Larch Gridshells under Asymmetric Alpine Snow Drift"
subtitle: "Discrete geodesic rationalization and full-scale load-cell telemetry of waste-free curved timber laths"
authors:
  - "Hélène Kellerhals"
  - "Lukas Oberholzer"
lab: "Chair of Discrete Differential Geometry"
journal: "Helvetia Technical Monographs"
volume: "Monograph Series No. 63, pp. 1–64"
year: 2026
date: "2026-09-28"
doi: "10.5555/hi.2026.03"
pages: 64
license: "CC BY 4.0 Open Monograph"
plate: "dag"
keywords:
  - "Discrete Differential Geometry"
  - "Developable Surfaces"
  - "Timber Gridshells"
  - "Structural Buckling"
abstract: "Doubly curved timber gridshells achieve high span-to-weight efficiency when individual laths follow geodesic trajectories across the reference surface, allowing flat straight planks to bend elastically into place without twist-induced torsion. We introduce an iterative curvature-flow solver that simultaneously aligns dual lath families along near-geodesic paths while maximizing asymmetric snow-drift buckling capacity. Validation on an 18-meter larch prototype demonstrates a 27% increase in critical snap-through load compared with uniform diagonal parameterization."
bibtex: |
  @techreport{kellerhals2026developable,
    author      = {Kellerhals, H{\'e}l{\`e}ne and Oberholzer, Lukas},
    title       = {Developable Larch Gridshells under Asymmetric Alpine Snow Drift},
    institution = {Helvetia Institute of Computation \& Spatial Systems},
    number      = {HI-MONO-2026-03},
    pages       = {1--64},
    year        = {2026},
    doi         = {10.5555/hi.2026.03}
  }
apa: "Kellerhals, H., & Oberholzer, L. (2026). Developable larch gridshells under asymmetric alpine snow drift (Monograph No. HI-MONO-2026-03, pp. 1–64). Helvetia Institute Open Press. https://doi.org/10.5555/hi.2026.03"
artifactUrl: "https://archive.helvetia-demo.example.org/records/hi-mono-2026-03"
featured: true
draft: false
---

## 1. Geodesic Rationalization Without Twist Stress

Elastic timber gridshells derive their construction speed from bending straight, flat-sawn planks over temporary falsework. Whenever a plank path deviates from a surface geodesic, geodesic curvature $\kappa_g \ne 0$ forces weak-axis edge bending and parasitic torsional shear during erection.

Our variational solver penalizes $\int \kappa_g^2 \, ds$ jointly with linearized asymmetrically weighted eigenvalue buckling sensitivity under leeward alpine snow accumulation.

## 2. Eighteen-Meter Courtyard Prototype

Constructed from 42 mm $\times$ 85 mm regional European larch (*Larix decidua*) laths bolted at scissor nodes without adhesives, the prototype canopy spanned 18.0 meters across the Quadrangle B south yard.

- **Zero Off-Cut Stock**: Straight plank nesting yielded 96.4% raw lumber utilization.
- **Asymmetric Ballast Campaign**: Thirty-two distributed hydraulic load cells simulated 1.8 kPa leeward drift loading over 21 days of fluctuating ambient humidity.
- **Deformation Fidelity**: Measured nodal vertical displacements matched isogeometric shell predictions within 3.1%.
