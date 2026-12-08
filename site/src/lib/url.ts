/**
 * Links inside this site. The site is served under a base path
 * (/templatecopy on GitHub Pages), so a bare "/cli/" would point at the wrong place.
 *
 *   href('/cli/')       -> '/templatecopy/cli/'
 *   href('/og.png')     -> '/templatecopy/og.png'
 *   abs('/cli/')        -> 'https://adsorgcn.github.io/templatecopy/cli/'
 *
 * Full URLs, '#anchors', 'mailto:' and the like pass through unchanged.
 */
import { site } from '../site.config';

const BASE = import.meta.env.BASE_URL.replace(/\/+$/, '');

export const href = (path = '/') => {
  if (/^[a-z][a-z0-9+.-]*:/i.test(path) || path.startsWith('#') || path.startsWith('//')) return path;
  return BASE + (path.startsWith('/') ? path : `/${path}`);
};

export const abs = (path = '/') => new URL(href(path), new URL(site.url).origin).href;

/** The page's path without the base, e.g. '/cli/'; used to mark the current menu item. */
export const local = (pathname: string) => {
  const p = pathname.startsWith(BASE) ? pathname.slice(BASE.length) : pathname;
  return p.startsWith('/') ? p : `/${p}`;
};
