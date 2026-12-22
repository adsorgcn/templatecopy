---
monographNo: "HI-MONO-2026-04"
title: "Proof-Carrying Trajectory Synthesis for Six-Axis Timber Mortise Joinery"
subtitle: "Machine-checked kinematic envelopes and force-bounded spindle feed adaptation in anisotropic hardwood"
authors:
  - "Anselm Vonderach"
  - "Clara Lindqvist"
  - "Jonas Reutlinger"
lab: "Chair of Formal Verification & Chair of Spatial Robotics"
journal: "Annals of Spatial Computation"
volume: "Vol. 14, No. 4, pp. 1–48"
year: 2026
date: "2026-11-14"
doi: "10.5555/hi.2026.04"
pages: 48
license: "CC BY 4.0 Open Monograph"
plate: "mesh"
keywords:
  - "Formal Verification"
  - "Robotic Timber Joinery"
  - "Six-Axis Kinematics"
  - "Force-Torque Control"
abstract: "Non-planar interlocking timber joints require multi-axis spindle trajectories operating within sub-millimeter clearances where tool deflection or singularity traversal can fracture structural tenons. We present a verified trajectory synthesizer that emits machine-checked collision and velocity certificates alongside closed-loop feed-rate bounds adapted to real-time spindle torque telemetry. Across 144 dry-fitted European beech assemblies tested to 185 kN, geometric clearance error remained below 0.18 mm with zero invariant violations."
bibtex: |
  @article{vonderach2026proof,
    author  = {Vonderach, Anselm and Lindqvist, Clara and Reutlinger, Jonas},
    title   = {Proof-Carrying Trajectory Synthesis for Six-Axis Timber Mortise Joinery},
    journal = {Annals of Spatial Computation},
    volume  = {14},
    number  = {4},
    pages   = {1--48},
    year    = {2026},
    doi     = {10.5555/hi.2026.04}
  }
apa: "Vonderach, A., Lindqvist, C., & Reutlinger, J. (2026). Proof-carrying trajectory synthesis for six-axis timber mortise joinery. Annals of Spatial Computation, 14(4), 1–48. https://doi.org/10.5555/hi.2026.04"
artifactUrl: "https://archive.helvetia-demo.example.org/records/hi-mono-2026-04"
featured: true
draft: false
---

## 1. Problem Formulation & Anisotropic Failure Modes

Dry-fitted architectural timber structures rely on stepped, non-planar mortise-and-tenon geometry to transfer bending and shear forces without synthetic adhesives or steel plates. When a six-axis industrial manipulator mills such pockets in seasoned beech (*Fagus sylvatica*), local grain orientation induces sharp variations in cutting resistance.

Conventional offline CAM pipelines assume rigid kinematics and homogeneous material density. Under high tangential load, elastic wrist deflection exceeding `0.35 mm` causes assembly wedging or premature shear cracking along the grain plane.

## 2. Machine-Checked Kinematic Certificates

Rather than treating the post-processor as an unverified translator, our compiler constructs an explicit swept-volume octree certificate for every tool segment $\gamma(t) \in SE(3)$:

1. **Singularity Margin Invariant**: Wrist alignment angle $\theta_5$ is bounded strictly away from zero ($\lvert\theta_5\rvert \ge 4.2^\circ$) across the entire mortise pocket.
2. **Torque-Bounded Feed Scaling**: The synchronous controller scales path parameter velocity $\dot{s}(t)$ dynamically within proven stopping-distance envelopes whenever axial spindle torque exceeds nominal knot-free thresholds.

| Test Campaign Specimen | Joint Topology | Peak Proof Load (kN) | Mean RMS Clearance (mm) | Certificate Audit |
| :--- | :--- | :--- | :--- | :--- |
| Series B-01 (48 joints) | Double Dovetail Collar | 142.6 | 0.14 | Verified (0 faults) |
| Series B-02 (48 joints) | Skewed Scarf Tenon | 168.4 | 0.17 | Verified (0 faults) |
| Series B-03 (48 joints) | Tri-Axial Node Lock | 185.9 | 0.16 | Verified (0 faults) |

## 3. Experimental Validation in Quadrangle B

All 144 joints were milled on Gantry Bay 2 and scanned via structured-light optical metrology prior to dry assembly on the 250 kN test frame. Full solver source code, proof obligations, and point-cloud deviations are archived in the [Reproducibility Deposit HI-2026-04](https://archive.helvetia-demo.example.org/records/hi-mono-2026-04).
