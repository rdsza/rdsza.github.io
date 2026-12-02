// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

import { buildRedirects } from './src/data/redirects.mjs';
import { rehypeBaseLinks } from './src/lib/rehype-base-links.mjs';

// The site lives at the domain root, https://rdsza.github.io/ (repo rdsza/rdsza.github.io).
// To serve it under a subpath instead, set BASE to e.g. '/webpage' and update the
// Sitemap line in public/robots.txt — every internal link goes through src/lib/url.ts
// and every redirect target through buildRedirects(), so nothing else needs to be touched.
const BASE = '/';

export default defineConfig({
  site: 'https://rdsza.github.io',
  base: BASE,
  trailingSlash: 'always',
  redirects: buildRedirects(BASE),
  integrations: [mdx(), sitemap()],
  markdown: {
    remarkPlugins: [remarkMath],
    // rehypeBaseLinks must run last so it sees every link the other plugins emit.
    rehypePlugins: [rehypeKatex, [rehypeBaseLinks, { base: BASE }]],
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      wrap: true,
    },
  },
  image: {
    // Emit modern formats; widths are requested per-component.
    responsiveStyles: true,
  },
  build: {
    inlineStylesheets: 'auto',
  },
});
