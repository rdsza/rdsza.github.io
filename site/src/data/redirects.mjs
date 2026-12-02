/**
 * Redirect table preserving every URL the old Jekyll site published.
 *
 * These paths are indexed by search engines and cited in papers and talks, so
 * they must not 404. Astro emits a meta-refresh stub at each old path.
 *
 * IMPORTANT: Astro prepends `base` to redirect *keys* but NOT to redirect
 * *values*, so the destinations have to carry the base themselves. That is what
 * `buildRedirects(base)` does — keep writing the map below base-relative and let
 * the function add the prefix.
 *
 * When you rename a page in future, add a line here rather than accepting a
 * broken inbound link.
 */
const MAP = {
  // --- Publications: /publication/<jekyll-slug> -> /publications/<slug>/ ---
  '/publication/2018-11-27-photoelectron': '/publications/photoelectron-adc2-nmm/',
  '/publication/2019-08-02-pumpprobeSNP': '/publications/spironaphthopyran-ring-opening/',
  '/publication/2019-09-12-science-allostericbreathing': '/publications/allosteric-breathing/',
  '/publication/2023-01-25-reports-energylandscape': '/publications/energy-landscapes-benchmarking/',
  '/publication/2024-12-06-merocyanine-spiropyran': '/publications/merocyanine-spiropyran/',
  '/publication/2025-02-01-manifoldem-python': '/publications/manifoldem-python/',

  // --- Blog posts: /posts/<yyyy>/<mm>/<slug>/ -> /writing/<slug>/ ---
  '/posts/2012/08/blog-post-1/': '/writing/cryo-electron-microscopy/',
  '/posts/2013/08/blog-post-2/': '/writing/manifold-alignment/',
  '/posts/2014/08/blog-post-3/': '/writing/ultrafast-dynamics/',
  '/posts/2019/01/ProteinLIg/': '/writing/protein-ligand-interactions/',
  '/posts/2019/08/LE/': '/writing/laplacian-eigenmaps/',
  '/posts/2022/01/MLE/': '/writing/maximum-likelihood-estimation/',
  '/posts/2022/01/activeLearning/': '/writing/active-learning/',
  '/posts/2023/01/registration/': '/writing/point-set-registration/',
  '/posts/2024/03/snakemake/': '/writing/snakemake-workflows/',
  '/posts/2024/06/2d-template-matching/': '/writing/2d-template-matching/',
  '/posts/2025/01/metric-homogenization-diffusion-maps/':
    '/writing/metric-homogenization-diffusion-maps/',

  // --- Talks ---
  '/talks/2025-07-27-mm2025-rotational-quantization/': '/talks/',

  // --- Renamed / retired sections ---
  '/year-archive/': '/writing/',
  '/posts/': '/writing/',
  '/resume/': '/cv/',
  '/portfolio/': '/visuals/',
};

/** @param {string} base e.g. '/webpage' or '/' */
export function buildRedirects(base) {
  const prefix = base === '/' ? '' : base.replace(/\/+$/, '');
  return Object.fromEntries(
    Object.entries(MAP).map(([from, to]) => [from, `${prefix}${to}`])
  );
}
