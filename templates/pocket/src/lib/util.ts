/** Shared helpers across pages and components. */
import { site } from '../site.config';

/** True when a link leaves this site. */
export const isExternal = (href: string) => /^https?:\/\//i.test(href) && !href.startsWith(site.url);

/**
 * Attributes for any anchor: outbound links open in a new tab with rel="noopener";
 * paid or affiliate links also carry sponsored + nofollow.
 */
export function linkAttrs(href: string, sponsored = false) {
  if (!isExternal(href)) return {};
  return { target: '_blank', rel: sponsored ? 'sponsored nofollow noopener' : 'noopener' };
}

/** Absolute URL on this site, for canonical tags and JSON-LD. */
export const absolute = (path: string) => new URL(path, site.url + '/').href;

/**
 * Checkout or download destination for a plan in src/content/plans/.
 * Reads `site.payments.links[planId]`; when empty, falls back to `/download/?plan=<id>`.
 */
export function planCheckoutHref(planId: string) {
  const configured = site.payments.links[planId]?.trim();
  if (configured) return configured;
  return planId === 'free' ? '/download/' : `/download/?plan=${encodeURIComponent(planId)}`;
}

/** 10 Dec 2026 */
export const shortDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

/** 2026-12-10 */
export const isoDate = (d: Date) => d.toISOString().slice(0, 10);

/** Estimated reading minutes for Markdown prose. */
export function readMinutes(body = '') {
  const words = body
    .replace(/```[\s\S]*?```/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 225));
}

/** Two-letter monogram from a person's name. */
export const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
