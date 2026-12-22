/** Shared helpers for URLs, commercial checkout fallbacks, dates and reading time. */
import { site } from '../site.config';

/** True when a URL points outside this site. */
export const isExternal = (href: string) => /^https?:\/\//i.test(href) && !href.startsWith(site.url);

/** True when an external link matches one of site.affiliateHosts. */
export function isAffiliateHost(href: string) {
  if (!isExternal(href) || !site.affiliateHosts.length) return false;
  try {
    const host = new URL(href).hostname.toLowerCase();
    return site.affiliateHosts.some((h) => host === h.toLowerCase() || host.endsWith(`.${h.toLowerCase()}`));
  } catch {
    return false;
  }
}

/** Attributes for links: external URLs open in a new tab with rel="noopener". */
export function linkAttrs(href: string, sponsored = false) {
  if (!isExternal(href)) return {};
  const isSponsored = sponsored || isAffiliateHost(href);
  return {
    target: '_blank',
    rel: isSponsored ? 'sponsored nofollow noopener' : 'noopener',
  };
}

/** Absolute URL on this site for canonical tags, RSS and JSON-LD. */
export const absolute = (path: string) => new URL(path, site.url + '/').href;

/** Resolve checkout link for a license tier, falling back cleanly when unconfigured. */
export function planCheckoutHref(planId: string, cycle: 'once' | 'annual' = 'annual') {
  if (planId === 'core') {
    const custom = site.payments.links.core?.[cycle]?.trim();
    return custom || '/quickstart/';
  }
  const configured = site.payments.links[planId]?.[cycle]?.trim() || site.payments.links[planId]?.annual?.trim() || site.payments.links[planId]?.once?.trim();
  if (configured) return configured;
  return `/contact/?plan=${encodeURIComponent(planId)}&billing=${encodeURIComponent(cycle)}`;
}

/** Resolve patronage / sponsorship URL, falling back to /contact/?topic=sponsorship. */
export function sponsorHref() {
  const url = site.sponsorUrl.trim();
  return url || '/contact/?topic=sponsorship';
}

/** Format date as "14 Nov 2026". */
export const shortDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

/** Format date as "2026-11-14". */
export const isoDate = (d: Date) => d.toISOString().slice(0, 10);

/** Estimated reading minutes for Markdown essays. */
export function readMinutes(body = '') {
  const words = body.replace(/```[\s\S]*?```/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 225));
}

/** Initials for maintainer badges. */
export const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
