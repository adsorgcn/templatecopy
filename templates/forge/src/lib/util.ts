/** Shared helpers for outbound links, sample-kit checkout fallbacks, pricing math and dates. */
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
 * Resolves a Sample Kit checkout link from site.payments.links[kitId].
 * When left empty, gracefully routes to /rfq/?kit=<kitId>.
 */
export function kitActionHref(kitId: string, extraParams?: Record<string, string>) {
  const link = site.payments.links[kitId];
  if (link && link.trim()) return link.trim();
  const params = new URLSearchParams({ kit: kitId, ...(extraParams ?? {}) });
  return `/rfq/?${params.toString()}`;
}

/** Formats USD/currency figures cleanly with tabular precision: $48.00 or $1,200 */
export function formatMoney(amount: number, decimals = 0) {
  return `${site.payments.symbol}${amount.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })}`;
}

/** 14 Oct 2026 */
export const shortDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

/** 2026-10-14 */
export const isoDate = (d: Date) => d.toISOString().slice(0, 10);

/** Estimated reading minutes for technical DFM notes. */
export function readMinutes(body = '') {
  const words = body.replace(/```[\s\S]*?```/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 215));
}

/** Two-letter uppercase monogram from an engineer's full name. */
export const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
