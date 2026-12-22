/** Shared formatting, URL, and outbound-link helpers. */
import { site } from '../site.config';

/** True when href leaves this site. */
export const isExternal = (href: string) => /^https?:\/\//i.test(href) && !href.startsWith(site.url);

/**
 * Attributes for outbound links: external links always get target="_blank" and rel="noopener";
 * affiliate / sponsored referral links receive rel="sponsored noopener".
 */
export function linkAttrs(href: string, sponsored = false) {
  if (!isExternal(href)) return {};
  return {
    target: '_blank',
    rel: sponsored ? 'sponsored noopener' : 'noopener',
  };
}

/** Resolves a contender's primary outbound action URL and whether it is a sponsored affiliate link. */
export function resolveContenderOutbound(c: { vendorUrl: string; affiliateUrl?: string }) {
  const aff = c.affiliateUrl?.trim() ?? '';
  if (aff) {
    return { href: aff, sponsored: true };
  }
  return { href: c.vendorUrl, sponsored: false };
}

/** Absolute URL on this site for canonical tags, RSS, and JSON-LD. */
export const absolute = (path: string) => new URL(path, site.url + '/').href;

/** Checkout URL for a commercial plan in site.config.ts, with graceful contact fallback. */
export function checkoutLink(planId: string, cycle: 'monthly' | 'annual') {
  const link = site.payments.links[planId]?.[cycle]?.trim();
  return link ? link : `/contact/?topic=commercial&plan=${encodeURIComponent(planId)}&billing=${cycle}`;
}

/** "18 Dec 2026" */
export const shortDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

/** "2026-12-18" */
export const isoDate = (d: Date) => d.toISOString().slice(0, 10);

/** Estimated reading minutes for Markdown prose. */
export function readMinutes(body = '') {
  const words = body.replace(/```[\s\S]*?```/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 225));
}

/** Format USD telemetry figures cleanly. */
export const usd = (n: number, digits = 2) => `${site.payments.symbol}${n.toFixed(digits)}`;
