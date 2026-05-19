---
layout: archive
permalink: /software/
title: "Software"
author_profile: true
---

I contribute to open-source software for machine learning and computational analysis of scientific imaging data. Released artifacts are a first-class output of my research — methods are only useful when other groups can run them.

---

## cisTEM — 2D Template Matching & in-situ particle detection

[**Website**](https://cistem.org/software) · [**Source**](https://github.com/timothygrant80/cisTEM)

cisTEM (computational imaging system for transmission electron microscopy) is a GPU-accelerated, open-source platform for cryo-EM image processing. As an active developer, I work on the **2D Template Matching (2DTM)** subsystem — matched-filter detection of macromolecular complexes over the joint space of position, orientation (SO(3)), and defocus — with a focus on:

- **Sensitivity at low SNR.** Noise-whitening filters, improved background modeling, and statistical calibration of detection peaks.
- **Search-space reduction.** Rotational quantization schemes that cut compute cost without sacrificing detection power.
- **Scalability.** GPU kernels (CUDA, cuFFT) and chunked I/O for tomographic and large-micrograph workflows.

**My contributions** (selected): <!-- TODO: link specific PRs / modules / features here once you confirm what to highlight publicly -->

---

## ManifoldEM (Python) — Manifold learning for cryo-EM conformational dynamics

[**Source**](https://github.com/GMashayekhi/ManifoldEM_Python) · [**Paper (Acta Cryst D, 2025)**](https://doi.org/10.1107/S2059798325001469)

A modern Python re-implementation of the ManifoldEM algorithm — diffusion-map–based recovery of biomolecular free-energy landscapes from cryo-EM single-particle snapshots. Co-author on the reference paper; contributor to the codebase.

**Why it matters:** The original implementation was MATLAB-only and effectively unreproducible outside the originating lab. The Python version makes the method usable by the broader structural-biology and ML-for-science communities and is the basis for ongoing work on metric-homogenization corrections (see [blog post](/posts/2025/01/metric-homogenization-diffusion-maps/)).

---

## Reproducibility & scientific-workflow infrastructure

Tools and patterns I've developed to make ML at cryo-EM scale practical:

- **Snakemake** workflow templates for end-to-end cryo-EM analysis on SLURM HPC clusters.
- **Docker** containers standardizing cisTEM / RELION / cryoSPARC execution environments.
- **Zarr / HDF5** chunked-storage layouts for terabyte-scale imaging datasets with parallel I/O.
- **Cross-platform interoperability** layers (RELION ↔ cryoSPARC ↔ cisTEM) for benchmarking methods across implementations.

<!-- TODO: link to public repositories where these live (or mark them as in-progress / internal). -->

---

## Other repositories

See [**github.com/rdsza**](https://github.com/rdsza) for additional code — analysis notebooks, prototype implementations, and teaching materials.
