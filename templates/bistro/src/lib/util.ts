/** Shared helpers for links, currency, dates and payment fallbacks. */
import { site } from '../site.config';

/** True when a link leaves this website. */
export const isExternal = (href: string) => /^https?:\/\//i.test(href) && !href.startsWith(site.url);

/** External links open in a new tab with rel="noopener"; sponsored links get sponsored + nofollow. */
export function linkAttrs(href: string, sponsored = false) {
  if (!isExternal(href)) return {};
  return { target: '_blank', rel: sponsored ? 'sponsored nofollow noopener' : 'noopener' };
}

/** Absolute URL on this site for canonical tags and JSON-LD. */
export const absolute = (path: string) => new URL(path, site.url + '/').href;

/** Format integer or decimal prices cleanly ($18 or $18.50). */
export const money = (n: number) => `${site.payments.symbol}${n % 1 ? n.toFixed(2) : n}`;

/** Returns configured payment URL if non-empty, or empty string when unconfigured. */
export function configuredPaymentUrl(key: string): string {
  const link = site.payments.links[key];
  return link && link.trim() ? link.trim() : '';
}

/** 14 Oct 2026 */
export const shortDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

/** 2026-10-14 */
export const isoDate = (d: Date) => d.toISOString().slice(0, 10);

/** Reading time in minutes for Markdown dispatches. */
export function readMinutes(body = '') {
  const words = body.replace(/```[\s\S]*?```/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

/** Two-letter monogram for chef and sommelier badges. */
export const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
