---
layout: archive
permalink: /research/
title: "Research"
author_profile: true
---

My research develops **machine learning and signal processing methods for inverse problems in scientific imaging**. The work spans three interlocking themes: learning low-dimensional structure from high-dimensional noisy data, detecting rare signals in cluttered backgrounds, and building the computational infrastructure that makes such methods practical at scale. Cryo-electron microscopy provides a driving application — its combination of extreme noise, geometric structure (the rotation group acting on every observation), and biological importance makes it an unusually rich testbed for general methods.

---

## 1. Manifold learning for conformational dynamics

Biomolecules are not static; they explore a continuous landscape of conformations whose geometry encodes function. Recovering this landscape from cryo-EM data is a fundamentally geometric machine-learning problem: each 2D image is a noisy projection of a 3D molecule in an *unknown* conformation, observed under an *unknown* rotation. The "conformational manifold" is entangled with the rotational manifold, and naive nonlinear dimensionality reduction produces embeddings dominated by viewing-direction artifacts rather than biology.

My work in this area focuses on **density- and geometry-corrected spectral methods** — diffusion maps with group-quotient kernels, metric homogenization for arbitrarily rotated manifolds, and benchmarking strategies that test whether recovered landscapes are faithful or merely plausible.

**Selected outputs:**
- *Energy landscapes from cryo-EM snapshots: a benchmarking study.* Scientific Reports (2023). [paper](https://www.nature.com/articles/s41598-023-28401-w)
- *The ManifoldEM method for cryo-EM: a step-by-step breakdown with a modern Python implementation.* Acta Crystallographica D (2025). [paper](https://doi.org/10.1107/S2059798325001469)
- Technical note: [Metric Homogenization for Arbitrarily Rotated Manifolds in Diffusion Maps](/posts/2025/01/metric-homogenization-diffusion-maps/)

---

## 2. Detection in low-SNR scientific imaging

Finding rare molecular targets in noisy micrographs — especially inside crowded cellular environments — is a detection problem at the limit of what statistics allows. Traditional pipelines pick candidates with heuristic blob detectors and clean up afterwards with classification. A more principled alternative is to treat detection as an **exhaustive matched-filter search over pose, position, and imaging parameters**, with peak statistics providing calibrated significance.

I work on 2D Template Matching (2DTM) in [cisTEM](https://cistem.org/software): improving sensitivity through better noise modeling, reducing search-space cost through rotational quantization, and exploring where learned features can complement or replace hand-engineered ones in the template-matching pipeline.

**Selected outputs:**
- *Rotational Quantization — A robust, improved analysis for particle identification in in-situ cryo-EM images.* Talk, Microscopy & Microanalysis 2025; Poster, CZ Imaging Institute CryoET Workshop 2025.
- Technical note: [2D Template Matching in cisTEM](/posts/2024/06/2d-template-matching/)
- Active development on [cisTEM](https://cistem.org/software).

---

## 3. Scalable ML systems for high-dimensional scientific data

Methods are only useful if they run. Modern cryo-EM datasets are terabytes per session; conformational landscapes need millions of particles to resolve; template matching searches the product of pixel positions and $SO(3)$. Making machine learning tractable on this data is its own research problem — one that touches storage layout, distributed computing, GPU kernels, and reproducibility.

I build infrastructure that lets methods scale without breaking: **chunked array storage (Zarr/HDF5)**, **workflow orchestration (Snakemake on SLURM)**, **containerized environments (Docker)**, and **interoperability layers** between RELION, cryoSPARC, and cisTEM. The goal is not "research software engineering" in the abstract — it's eliminating the cliff between a method that works on a toy benchmark and one that runs on a real experimental dataset.

---

## 4. Earlier work: ultrafast molecular dynamics

During my Ph.D. at the Max Planck Institute for the Structure and Dynamics of Matter, I used ab initio quantum chemistry and TD-DFT to study ultrafast photochemistry, nuclear wavepacket dynamics, and photochromic molecular crystals. This work — on spironapthopyrans, merocyanines, photoelectron dynamics, and 2D transition-metal dichalcogenides — informs my present perspective on what "dynamics" means in a structural setting, and on the kinds of physical priors that can sharpen otherwise data-hungry learning problems. See the [Publications](/publications/) page for details.

---

## Future directions

<!-- TODO: 1–2 paragraph teaser of the research program you'd build as a faculty member. Suggested angles: (a) generalizing group-equivariant spectral methods beyond cryo-EM to other scientific imaging modalities; (b) learned priors / score-based models for low-SNR detection; (c) foundation-model-scale pretraining on unlabeled scientific imaging corpora. A short PDF "Research Statement" can also be linked from here. -->

*A more detailed research statement is available on request.*
