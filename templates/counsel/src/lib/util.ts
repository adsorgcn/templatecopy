/** Shared helpers for external link safety, fee payment fallbacks, dates and monograms. */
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
 * Resolves a fixed-fee or retainer payment link from site.payments.links[feeId].
 * When left empty, gracefully routes to /consult/?matter=<feeId>.
 */
export function feeActionHref(feeId: string) {
  const link = site.payments.links[feeId];
  return link && link.trim() ? link.trim() : `/consult/?matter=${encodeURIComponent(feeId)}`;
}

/**
 * Resolves the paid partner consultation booking link from site.bookingUrl
 * (or site.payments.links['partner-consultation']), falling back to /consult/?matter=...
 */
export function bookingHref(matter = 'partner-consultation') {
  const url = site.bookingUrl.trim() || (site.payments.links['partner-consultation'] ?? '').trim();
  return url || `/consult/?matter=${encodeURIComponent(matter)}`;
}

/** Formats currency figures cleanly with tabular precision: $3,200 */
export function formatMoney(amount: number) {
  return `${site.payments.symbol}${amount.toLocaleString('en-US')}`;
}

/** 18 Nov 2026 */
export const shortDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

/** 2026-11-18 */
export const isoDate = (d: Date) => d.toISOString().slice(0, 10);

/** Estimated reading minutes for legal & tax memoranda. */
export function readMinutes(body = '') {
  const words = body.replace(/```[\s\S]*?```/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

/** Two-letter uppercase monogram from a partner's full name. */
export const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter((p) => !/^(dr\.|prof\.|hon\.)$/i.test(p))
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
