/**
 * CV source of truth.
 *
 * Publications and talks are NOT duplicated here — the /cv/ page renders them
 * from the `publications` and `talks` collections, so adding a paper or a talk
 * updates the CV automatically. Everything else lives in this file.
 */

export interface Education {
  degree: string;
  institution: string;
  years: string;
  detail?: string;
}

export interface Experience {
  title: string;
  dates: string;
  institution: string;
  location: string;
  summary: string;
  supervisor?: string;
  highlights: string[];
  current?: boolean;
}

export const summary = `Machine learning researcher developing methods for inverse problems in scientific imaging — manifold learning and spectral methods for recovering low-dimensional structure from noisy high-dimensional data, matched-filter and learned detection for rare-event identification at low signal-to-noise, and scalable ML systems for terabyte-scale experimental datasets. Published in Science, Nature Communications, Scientific Reports and Acta Crystallographica D; active developer on open-source software used by the cryo-EM community (cisTEM, ManifoldEM Python).`;

export const education: Education[] = [
  {
    degree: 'Ph.D. Computational Physics, magna cum laude',
    institution:
      'Max Planck Institute for the Structure and Dynamics of Matter / University of Hamburg',
    years: '2015–2019',
    detail: 'Femtosecond and quantum chemistry; protein dynamics',
  },
  {
    degree: 'M.Sc. Physics, with distinction',
    institution: 'National Institute of Technology Karnataka, Surathkal, India',
    years: '2013–2015',
    detail: 'Molecular dynamics; statistical physics',
  },
  {
    degree: 'B.Sc. Physical Sciences, with distinction',
    institution: 'St. Aloysius College, Mangalore, India',
    years: '2010–2013',
    detail: 'Optical fibres; spectroscopy; numerical analysis',
  },
];

export const experience: Experience[] = [
  {
    title: 'Assistant Scientist',
    dates: 'August 2023 – present',
    institution: 'Morgridge Institute for Research',
    location: 'Madison, WI',
    summary:
      'Method development for low-SNR detection and ML-based analysis of cryo-EM imaging data.',
    supervisor: 'Dr Timothy Grant',
    current: true,
    highlights: [
      'Developing the 2D Template Matching (2DTM) method in cisTEM: matched-filter detection of macromolecular complexes over the joint space of position, orientation (SO(3)) and defocus, with calibrated peak-statistics significance.',
      'Designed rotational quantization schemes that reduce 2DTM search-space cost while preserving detection sensitivity — presented at Microscopy & Microanalysis 2025 and the CZ Imaging Institute CryoET workshop 2025.',
      'Active developer on the open-source cisTEM platform, contributing GPU-accelerated modules used by the cryo-EM community.',
      'Built scalable systems (Zarr chunked storage, Snakemake workflows on SLURM, Docker containers) that make ML at terabyte scale practical for in-situ cryo-EM datasets.',
      'Implemented interoperability layers between RELION, cryoSPARC and cisTEM, enabling cross-platform method comparison and benchmarking.',
    ],
  },
  {
    title: 'BioXFEL Postdoctoral Fellow',
    dates: 'October 2019 – July 2023',
    institution: 'University of Wisconsin–Milwaukee',
    location: 'Milwaukee, WI',
    summary:
      'Manifold learning and spectral methods for recovering conformational dynamics from cryo-EM snapshots.',
    supervisor: 'Prof. Abbas Ourmazd & Prof. Peter Schwander',
    highlights: [
      'Developed diffusion-map and density-corrected kernel methods for recovering free-energy landscapes from noisy 2D cryo-EM projections, disentangling conformational from rotational degrees of freedom on group-quotient manifolds.',
      'First-author benchmarking study (Scientific Reports, 2023) establishing the conditions under which manifold-learning energy landscapes faithfully recover ground-truth biomolecular dynamics.',
      'Co-author on the modern ManifoldEM Python implementation (Acta Crystallographica D, 2025), making the method reproducible and accessible beyond the originating lab.',
      'Designed end-to-end pipelines for million-particle cryo-EM analysis on HPC clusters.',
    ],
  },
  {
    title: 'Doctoral Researcher',
    dates: 'September 2015 – September 2019',
    institution: 'Max Planck Institute for the Structure and Dynamics of Matter',
    location: 'Hamburg, Germany',
    summary:
      'Ab initio quantum chemistry and ultrafast molecular dynamics; computational pipelines for spectroscopy and electron diffraction.',
    supervisor: 'Prof. R. J. Dwayne Miller & Prof. Angel Rubio',
    highlights: [
      'Dissertation (magna cum laude) on ab initio modelling of ultrafast photochemistry and nuclear wavepacket dynamics.',
      'Built Python pipelines for electron diffraction and X-ray emission spectroscopy data processing.',
      'Developed workflow wrappers integrating multiple quantum chemistry and molecular simulation packages.',
      'Studied spin–orbit coupling in 2D transition-metal dichalcogenides using TD-DFT (with Prof. Angel Rubio, 2015–2016).',
    ],
  },
];

export const skills = [
  {
    name: 'Machine learning & computer vision',
    items: [
      'Manifold learning, diffusion maps, spectral methods, density-corrected kernels',
      'Matched-filter and template-based detection; signal processing at low SNR',
      'Group-equivariant and rotationally invariant feature design (SO(2), SO(3))',
      'Dimensionality reduction, embeddings and clustering on non-Euclidean spaces',
      'PyTorch, OpenCV',
    ],
  },
  {
    name: 'Programming & software engineering',
    items: [
      'Python (primary), C++, CUDA, MATLAB, R',
      'Git/GitHub, modular package design, testing, documentation',
      'Open-source: cisTEM (active developer), ManifoldEM Python (co-author)',
    ],
  },
  {
    name: 'Scalable systems & HPC',
    items: [
      'Workflow orchestration: Snakemake, GitHub Actions CI/CD',
      'Chunked array storage: Zarr, HDF5; distributed compute with Dask',
      'SLURM scheduling; GPU-accelerated pipelines',
      'Docker containerization for reproducible execution',
    ],
  },
  {
    name: 'Cryo-EM & computational structural biology',
    items: [
      'Single-particle analysis: RELION, cryoSPARC, cisTEM',
      '2D template matching (2DTM); in-situ particle detection',
      'Synthetic dataset simulation for benchmarking',
      'Free-energy / landscape estimation from sampled snapshots',
    ],
  },
  {
    name: 'Molecular modelling & simulation',
    items: [
      'Molecular dynamics: GROMACS, NAMD, Monte Carlo methods',
      'Quantum chemistry: Gaussian, Q-Chem, TD-DFT',
    ],
  },
  {
    name: 'Visualization',
    items: ['Plotly, matplotlib, ChimeraX, VMD, OpenVR'],
  },
];

export const grants = [
  { name: 'BioXFEL STC Scholarship', funder: 'National Science Foundation', dates: '2020–2022' },
  {
    name: 'IMPRS-UFAST Graduate Fellowship',
    funder: 'Max Planck Society',
    dates: '2015–2019',
  },
];

export const awards = [
  {
    name: 'Best Poster Award',
    detail: 'Symposium “In Celebration of the Electron”, MPSD Hamburg',
    year: '2017',
  },
  {
    name: 'INSPIRE Scholarship',
    detail: 'Department of Science and Technology, India',
    year: '2010–2015',
  },
];

export const service = [
  {
    role: 'Committee member, Postdoctoral Association',
    institution: 'University of Wisconsin–Madison',
    dates: '',
  },
  {
    role: 'Elected representative, Max Planck PhDNet',
    institution: 'Doctoral network of the Max Planck Society',
    dates: '2018–2019',
  },
  // TODO — peer review. Faculty search committees weight this heavily. Add the
  // journals and conferences you have reviewed for, e.g.:
  {
     role: 'Peer co-reviewer',
     institution: 'Nature Biotechnology',
     dates: '2025–present',
  },
];

export const certifications = [
  {
    name: 'Genomic Data Science Specialization',
    institution: 'Johns Hopkins University',
    year: '2021',
  },
];

export const languages = [
  { language: 'English', level: 'Fluent (C1)' },
  { language: 'German', level: 'Intermediate (B1)' },
  { language: 'French', level: 'Basic (A2)' },
];
