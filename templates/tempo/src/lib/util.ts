/** Shared helpers for links, membership checkout fallbacks, dates and coach initials. */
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
 * Resolves a membership or class-pack checkout link from site.payments.links[tierId].
 * When left empty, gracefully routes to /contact/?tier=<tierId>.
 */
export function tierActionHref(tierId: string) {
  const link = site.payments.links[tierId];
  return link && link.trim() ? link.trim() : `/contact/?tier=${encodeURIComponent(tierId)}`;
}

/**
 * Resolves a session or trial booking link from site.bookingUrl,
 * falling back to /contact/?session=<sessionId> when empty.
 */
export function sessionBookingHref(sessionId = 'intro-trial') {
  const url = site.bookingUrl.trim();
  return url || `/contact/?session=${encodeURIComponent(sessionId)}`;
}

/** Formats currency figures cleanly with tabular precision: $184 or $28.00 */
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

/** Estimated reading minutes for training journal essays. */
export function readMinutes(body = '') {
  const words = body.replace(/```[\s\S]*?```/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 225));
}

/** Two-letter uppercase monogram from a coach's full name. */
export const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
