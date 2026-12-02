/**
 * Site-wide identity, navigation and links.
 * This is the one file to edit for anything that appears in the header,
 * footer, or structured data.
 */

export const site = {
  name: 'Raison Dsouza',
  shortName: 'Raison Dsouza',
  initials: 'RD',
  jobTitle: 'Assistant Scientist',
  affiliation: 'Morgridge Institute for Research',
  affiliationUrl: 'https://morgridge.org/',
  profileUrl: 'https://morgridge.org/profile/raison-dsouza/',
  location: 'Madison, Wisconsin',

  /** One line, used in the hero and as the meta description fallback. */
  tagline:
    'Machine learning methods for inverse problems in scientific imaging.',

  description:
    'Raison Dsouza develops machine learning and signal processing methods for inverse problems in scientific imaging — manifold learning for conformational dynamics, detection at low signal-to-noise, and scalable systems for terabyte-scale cryo-EM data.',

  links: {
    scholar: 'https://scholar.google.com/citations?user=Vft8bSUAAAAJ&hl=en&oi=ao',
    github: 'https://github.com/rdsza',
    orcid: 'https://orcid.org/0000-0003-4404-936X',
    researchgate: 'https://www.researchgate.net/profile/Raison-Dsouza',
    // TODO: add if you want them public
    email: '',
    linkedin: '',
    bluesky: '',
  },

  /** Path to the CV PDF, relative to /public. Empty string hides the button. */
  cvPdf: '/cv/raison-dsouza-cv.pdf',
  researchStatementPdf: '', // e.g. '/cv/raison-dsouza-research-statement.pdf'
} as const;

export const nav = [
  { label: 'Research', href: '/research/' },
  { label: 'Publications', href: '/publications/' },
  { label: 'Talks', href: '/talks/' },
  { label: 'Teaching', href: '/teaching/' },
  { label: 'Software', href: '/software/' },
  { label: 'Writing', href: '/writing/' },
  { label: 'CV', href: '/cv/' },
] as const;

/** Secondary links — footer and homepage only, to keep the header short. */
export const secondaryNav = [
  { label: 'Visuals', href: '/visuals/' },
  { label: 'About', href: '/about/' },
] as const;

export const socialLinks = [
  { label: 'Google Scholar', href: site.links.scholar, icon: 'scholar' },
  { label: 'GitHub', href: site.links.github, icon: 'github' },
  { label: 'ORCID', href: site.links.orcid, icon: 'orcid' },
  { label: 'ResearchGate', href: site.links.researchgate, icon: 'researchgate' },
] as const;
