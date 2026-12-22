/** Shared helpers for links, payment fallbacks, tariff formatting, dates and initials. */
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
 * Resolves a seasonal club pass checkout link from site.payments.links[passId].
 * When left empty, gracefully routes to /reserve/?pass=<passId>#inquiry.
 */
export function passActionHref(passId: string) {
  const link = site.payments.links[passId];
  return link && link.trim() ? link.trim() : `/reserve/?pass=${encodeURIComponent(passId)}#inquiry`;
}

/**
 * Resolves optional itinerary briefing URL from site.bookingUrl,
 * falling back to /contact/?topic=itinerary-briefing when empty.
 */
export function briefingHref(topic = 'itinerary-briefing') {
  const url = site.bookingUrl.trim();
  return url || `/contact/?topic=${encodeURIComponent(topic)}`;
}

/** Formats currency figures cleanly with tabular precision: €1,450 */
export function formatMoney(amount: number) {
  return `${site.payments.symbol}${Math.round(amount).toLocaleString('en-US')}`;
}

/** Computes 7+ day (-12%) and 14+ day (-22%) daily rate tiers for a base daily rate. */
export function tariffTiers(dailyRate: number) {
  return {
    day1: dailyRate,
    day7: Math.round(dailyRate * 0.88),
    day14: Math.round(dailyRate * 0.78),
  };
}

/** 18 Oct 2026 */
export const shortDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

/** 2026-10-18 */
export const isoDate = (d: Date) => d.toISOString().slice(0, 10);

/** Estimated reading minutes for journal dispatches. */
export function readMinutes(body = '') {
  const words = body.replace(/```[\s\S]*?```/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 225));
}

/** Two-letter uppercase monogram from a crew member's full name. */
export const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
