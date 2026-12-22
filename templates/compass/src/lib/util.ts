/** Shared helpers for links, checkout fallbacks, dates, telemetry formatting and deterministic seeds. */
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
 * Resolves a berth deposit / charter checkout link from site.payments.links[planId].
 * When left empty, gracefully routes to /book/?tier=<planId>#questionnaire.
 */
export function paymentHref(planId: string, extraQuery = '') {
  const link = site.payments.links[planId];
  if (link && link.trim()) return link.trim();
  const q = extraQuery ? `&${extraQuery.replace(/^\?/, '')}` : '';
  return `/book/?tier=${encodeURIComponent(planId)}${q}#questionnaire`;
}

/**
 * Resolves the 1-on-1 route readiness review booking link,
 * falling back to /book/?tier=routeConsult#questionnaire when empty.
 */
export function consultHref() {
  const url = site.bookingUrl.trim();
  return url || '/book/?tier=routeConsult#questionnaire';
}

/** Formats currency figures cleanly with tabular precision: $3,450 */
export function formatMoney(amount: number) {
  return `${site.payments.symbol}${amount.toLocaleString('en-US')}`;
}

/** Formats elevation meters with commas: 2,840m */
export function formatMeters(m: number) {
  return `${m.toLocaleString('en-US')}m`;
}

/** 18 Jun 2027 */
export const shortDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

/** 2027-06-18 */
export const isoDate = (d: Date) => d.toISOString().slice(0, 10);

/** Estimated reading minutes for field-notes dispatches. */
export function readMinutes(body = '') {
  const words = body.replace(/```[\s\S]*?```/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

/** Deterministic integer hash for generative cartographic contour variation. */
export function seedHash(input: string) {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}
