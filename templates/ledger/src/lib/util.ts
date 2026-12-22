/** Shared URL, date, checkout and deterministic seed helpers. */
import { site } from '../site.config';

/** True when `href` points outside this site's configured origin. */
export const isExternal = (href: string) => /^https?:\/\//i.test(href) && !href.startsWith(site.url);

/** Returns `target="_blank" rel="noopener"` (plus `sponsored nofollow` when paid) for external URLs. */
export function linkAttrs(href: string, sponsored = false) {
  if (!isExternal(href)) return {};
  return { target: '_blank', rel: sponsored ? 'sponsored nofollow noopener' : 'noopener' };
}

/** Resolves a site-relative path against `site.url`. */
export const absolute = (path: string) => new URL(path, site.url + '/').href;

/** Returns configured checkout URL for a plan & cycle, or falls back to `/signup/?plan=...&billing=...`. */
export function checkoutLink(planId: string, cycle: 'monthly' | 'annual') {
  const link = site.payments.links[planId]?.[cycle];
  return link && link.trim() ? link : `/signup/?plan=${planId}&billing=${cycle}`;
}

/** Formats Date as `14 Nov 2026` in UTC. */
export const shortDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

/** Formats Date as `2026-11-14`. */
export const isoDate = (d: Date) => d.toISOString().slice(0, 10);

/** Estimated reading time in minutes for a Markdown body. */
export function readMinutes(body = '') {
  const words = body.replace(/```[\s\S]*?```/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 225));
}

/** Two-letter monogram initials from a person's name. */
export const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

/** Deterministic 0..1 seed from a string so SVG engravings stay reproducible. */
export function seed(text: string) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return ((h >>> 0) % 10000) / 10000;
}
