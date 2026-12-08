/** Small helpers shared by pages and components. */
import { site } from '../site.config';

/** A link that leaves this site. */
export const isExternal = (href: string) => /^https?:\/\//i.test(href) && !href.startsWith(site.url);

/**
 * Attributes for any link: external links open in a new tab with rel=noopener;
 * paid or affiliate links also get sponsored + nofollow.
 */
export function linkAttrs(href: string, sponsored = false) {
  if (!isExternal(href)) return {};
  return { target: '_blank', rel: sponsored ? 'sponsored nofollow noopener' : 'noopener' };
}

/** Absolute URL on this site, for canonical tags and structured data. */
export const absolute = (path: string) => new URL(path, site.url + '/').href;

/** Checkout link for a plan and billing cycle, read from site.config.ts. */
export function checkoutLink(planId: string, cycle: 'monthly' | 'annual') {
  const link = site.payments.links[planId]?.[cycle];
  return link && link.trim() ? link : `/signup/?plan=${planId}&billing=${cycle}`;
}

/** 4 Mar 2026 */
export const shortDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

/** 2026-03-04 */
export const isoDate = (d: Date) => d.toISOString().slice(0, 10);

/** Minutes to read a Markdown body. */
export function readMinutes(body = '') {
  const words = body.replace(/```[\s\S]*?```/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 230));
}

/** Initials for monogram avatars. */
export const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

/** Stable number 0..1 from a string; used to vary generated art per page. */
export function seed(text: string) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return ((h >>> 0) % 10000) / 10000;
}

/** "1,000 lx" */
export const luxLabel = (lux: number) => `${lux.toLocaleString('en-US')} lx`;
