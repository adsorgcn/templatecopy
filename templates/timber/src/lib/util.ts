/** Shared helpers for links, payment fallbacks, dates and architectural elevation seeds. */
import { site } from '../site.config';

/** True when a link leaves this site's origin. */
export const isExternal = (href: string) => /^https?:\/\//i.test(href) && !href.startsWith(site.url);

/** Attributes for any <a> tag: external URLs open in a new tab with rel="noopener". */
export function linkAttrs(href: string, sponsored = false) {
  if (!isExternal(href)) return {};
  return { target: '_blank', rel: sponsored ? 'sponsored nofollow noopener' : 'noopener' };
}

/** Resolves a site-relative path against site.url for canonical URLs and JSON-LD. */
export const absolute = (path: string) => new URL(path, site.url + '/').href;

/**
 * Resolves a package checkout link from site.payments.links[packageId].
 * When left empty, gracefully routes to /contact/?package=<packageId>.
 */
export function packageActionHref(packageId: string) {
  const link = site.payments.links[packageId];
  return link && link.trim() ? link.trim() : `/contact/?package=${encodeURIComponent(packageId)}`;
}

/**
 * Resolves the workshop consultation / survey booking link from site.bookingUrl,
 * falling back to /contact/?package=consultation when empty.
 */
export function bookingHref(pkg = 'consultation') {
  const url = site.bookingUrl.trim();
  return url || `/contact/?package=${encodeURIComponent(pkg)}`;
}

/** Formats currency figures cleanly with tabular precision: £18,500 */
export function formatMoney(amount: number) {
  return `${site.payments.symbol}${Math.round(amount).toLocaleString('en-GB')}`;
}

/** Converts square metres to rounded square feet for dual architectural callouts. */
export function sqmToSqft(sqm: number) {
  return Math.round(sqm * 10.7639);
}

/** 14 Oct 2026 */
export const shortDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

/** 2026-10-14 */
export const isoDate = (d: Date) => d.toISOString().slice(0, 10);

/** Estimated reading minutes for workshop journal notebooks. */
export function readMinutes(body = '') {
  const words = body.replace(/```[\s\S]*?```/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

/** Two-letter uppercase monogram from a craftsperson's full name. */
export const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
