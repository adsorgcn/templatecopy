/** Shared helpers for links, collector payment fallbacks, dates and museum edition formatting. */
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
 * Resolves a payment link from site.payments.links[paymentKey].
 * When left empty, gracefully routes to /contact/ with structured query params.
 */
export function paymentHref(paymentKey: string, fallbackQuery: Record<string, string> = {}) {
  const link = site.payments.links[paymentKey];
  if (link && link.trim()) return link.trim();
  const params = new URLSearchParams({ item: paymentKey, ...fallbackQuery });
  return `/contact/?${params.toString()}`;
}

/** True when a configured external payment URL exists for paymentKey. */
export function hasPaymentLink(paymentKey: string) {
  const link = site.payments.links[paymentKey];
  return Boolean(link && link.trim());
}

/**
 * Resolves the private viewing / curatorial tour booking link from site.bookingUrl,
 * falling back to /contact/?inquiry=viewing when empty.
 */
export function bookingHref(extra: Record<string, string> = {}) {
  const url = site.bookingUrl.trim();
  if (url) return url;
  const params = new URLSearchParams({ inquiry: 'viewing', ...extra });
  return `/contact/?${params.toString()}`;
}

/** Formats currency figures cleanly with tabular precision: $1,650 */
export function formatMoney(amount: number) {
  return `${site.payments.symbol}${amount.toLocaleString('en-US')}`;
}

/** 18 Oct 2026 */
export const shortDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

/** 2026-10-18 */
export const isoDate = (d: Date) => d.toISOString().slice(0, 10);

/** Estimated reading minutes for curatorial & conservation essays. */
export function readMinutes(body = '') {
  const words = body.replace(/```[\s\S]*?```/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 215));
}

/** Two-letter uppercase monogram from a person's full name. */
export const initials = (name: string) =>
  name
    .replace(/^(Dr\.|Prof\.)\s+/i, '')
    .split(/[\s-]+/)
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
