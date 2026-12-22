/** Shared helpers for URLs, formatting, reading times and booking links. */
import { site } from '../site.config';

/** True when a link leaves this site. */
export const isExternal = (href: string) => /^https?:\/\//i.test(href) && !href.startsWith(site.url);

/** Attributes for links so external URLs always open safely in a new tab. */
export function linkAttrs(href: string, sponsored = false) {
  if (!isExternal(href)) return {};
  return {
    target: '_blank',
    rel: sponsored ? 'sponsored nofollow noopener' : 'noopener',
  };
}

/** Canonical absolute URL on this site. */
export const absolute = (path: string) => new URL(path, site.url + '/').href;

/** Format whole currency amounts cleanly ($140). */
export const money = (amount: number) =>
  new Intl.NumberFormat(site.locale, {
    style: 'currency',
    currency: site.payments.currency,
    maximumFractionDigits: amount % 1 === 0 ? 0 : 2,
  }).format(amount);

/**
 * Resolve booking link for a specific treatment slug and optional coverage tier.
 * If `site.bookingUrl` is configured, appends `?treatment=...` to that external URL;
 * otherwise links cleanly to `/book/?treatment=...#request-visit`.
 */
export function bookingHref(treatmentSlug?: string, tierId?: string) {
  const base = site.bookingUrl.trim();
  const params = new URLSearchParams();
  if (treatmentSlug) params.set('treatment', treatmentSlug);
  if (tierId) params.set('tier', tierId);
  const qs = params.toString();

  if (base) {
    const sep = base.includes('?') ? '&' : '?';
    return qs ? `${base}${sep}${qs}` : base;
  }
  return qs ? `/book/?${qs}#request-visit` : '/book/#request-visit';
}

/**
 * Resolve payment link for a package or gift voucher in src/content/packages/.
 * Returns null when unconfigured so UI can hide direct-checkout buttons or route to inquiry.
 */
export function packagePaymentLink(packageId: string): string | null {
  const raw = site.payments.links[packageId]?.trim();
  return raw ? raw : null;
}

/** Format a Date as '14 Nov 2026'. */
export const shortDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

/** Format a Date as '2026-11-14'. */
export const isoDate = (d: Date) => d.toISOString().slice(0, 10);

/** Estimated reading minutes for Markdown guides. */
export function readMinutes(body = '') {
  const words = body.replace(/```[\s\S]*?```/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(2, Math.round(words / 210));
}

/** Clean tel: URI from human-formatted phone string. */
export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`;
