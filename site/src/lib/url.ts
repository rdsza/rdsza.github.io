/**
 * Prefix an internal path with the configured `base`.
 *
 * Astro does not rewrite hrefs automatically, so every internal link in this
 * codebase goes through here. That means moving the site from
 * rdsza.github.io/webpage/ to a domain root is a one-line change in
 * astro.config.mjs rather than a find-and-replace.
 */
const BASE = import.meta.env.BASE_URL; // '/webpage/' or '/'

export function url(path = '/'): string {
  const clean = path.startsWith('/') ? path.slice(1) : path;
  const base = BASE.endsWith('/') ? BASE : `${BASE}/`;
  return `${base}${clean}`;
}

/** Absolute URL, for canonical links, OG tags and RSS. */
export function absoluteUrl(path: string, site: URL | undefined): string {
  const origin = site?.origin ?? 'https://rdsza.github.io';
  return new URL(url(path), origin).href;
}

/** True when `href` is the current page (or an ancestor section of it). */
export function isCurrent(href: string, pathname: string): boolean {
  const target = url(href).replace(/\/+$/, '');
  const here = pathname.replace(/\/+$/, '');
  if (target === url('/').replace(/\/+$/, '')) return here === target;
  return here === target || here.startsWith(`${target}/`);
}
