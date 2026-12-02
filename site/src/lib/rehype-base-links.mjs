/**
 * rehype plugin: prefix root-relative links in markdown/MDX with the site `base`.
 *
 * Astro rewrites neither hrefs nor srcs authored inside content files, so a link
 * written as `/writing/foo/` would 404 on a site served from /webpage/. This lets
 * content keep using clean base-relative paths — the build adds the prefix.
 *
 * Left alone: external URLs, protocol-relative `//`, anchors, mailto:, and
 * anything already carrying the prefix.
 */

const ATTRS = ['href', 'src'];

function needsPrefix(value, prefix) {
  return (
    typeof value === 'string' &&
    value.startsWith('/') &&
    !value.startsWith('//') &&
    value !== prefix &&
    !value.startsWith(`${prefix}/`)
  );
}

function walk(node, prefix) {
  if (node.type === 'element' && node.properties) {
    for (const attr of ATTRS) {
      if (needsPrefix(node.properties[attr], prefix)) {
        node.properties[attr] = prefix + node.properties[attr];
      }
    }
  }
  if (Array.isArray(node.children)) {
    for (const child of node.children) walk(child, prefix);
  }
}

export function rehypeBaseLinks({ base = '/' } = {}) {
  const prefix = base === '/' ? '' : base.replace(/\/+$/, '');
  return (tree) => {
    if (!prefix) return;
    walk(tree, prefix);
  };
}
