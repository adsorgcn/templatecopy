/** Shared helpers for URLs, external/sponsored link attributes, dates and read times. */
import { site } from '../site.config';

/** True when `href` points to an external domain outside `site.url`. */
export const isExternal = (href: string) => /^https?:\/\//i.test(href) && !href.startsWith(site.url);

/**
 * Returns attributes for external links:
 * - normal external links get `target="_blank" rel="noopener"`
 * - affiliate / sponsored links get `target="_blank" rel="sponsored noopener"`
 */
export function linkAttrs(href: string, sponsored = false) {
  if (!isExternal(href)) return {};
  return {
    target: '_blank',
    rel: sponsored ? 'sponsored noopener' : 'noopener',
  };
}

/** Resolves an absolute URL against `site.url` for canonical tags and JSON-LD. */
export const absolute = (path: string) => new URL(path, site.url + '/').href;

/** Returns configured payment checkout link for `key`, or empty string when unconfigured. */
export function paymentLink(key: string): string {
  return (site.payments.links[key] ?? '').trim();
}

/** Formats Date as `14 Nov 2026` in UTC. */
export const shortDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

/** Formats Date as `2026-11-14`. */
export const isoDate = (d: Date) => d.toISOString().slice(0, 10);

/** Estimates reading minutes for a Markdown body. */
export function readMinutes(body = '') {
  const words = body.replace(/```[\s\S]*?```/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 225));
}

/** Two-letter uppercase initials for author monograms. */
export const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

/** URL-safe slug for category query strings. */
export const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
