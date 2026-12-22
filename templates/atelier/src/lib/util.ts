/** Shared helpers for links, payment fallbacks, dates and architectural plate seeds. */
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
 * Resolves a plan checkout link from site.payments.links[planId].
 * When left empty, gracefully routes to /contact/?scope=<planId>.
 */
export function planActionHref(planId: string) {
  const link = site.payments.links[planId];
  return link && link.trim() ? link.trim() : `/contact/?scope=${encodeURIComponent(planId)}`;
}

/**
 * Resolves the paid discovery / architecture call link from site.bookingUrl,
 * falling back to /contact/?scope=discovery-call when empty.
 */
export function bookingHref(scope = 'discovery-call') {
  const url = site.bookingUrl.trim();
  return url || `/contact/?scope=${encodeURIComponent(scope)}`;
}

/** Formats USD/currency figures cleanly with tabular precision: $18,000 */
export function formatMoney(amount: number) {
  return `${site.payments.symbol}${amount.toLocaleString('en-US')}`;
}

/** 14 Oct 2026 */
export const shortDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

/** 2026-10-14 */
export const isoDate = (d: Date) => d.toISOString().slice(0, 10);

/** Estimated reading minutes for journal essays. */
export function readMinutes(body = '') {
  const words = body.replace(/```[\s\S]*?```/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 225));
}

/** Two-letter uppercase monogram from a person's full name. */
export const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
