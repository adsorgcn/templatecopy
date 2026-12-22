/**
 * Markdown build-time plugins wired through `@astrojs/markdown-satteri`:
 *
 * 1. `siteTokens`: replaces `{{site.name}}`, `{{site.email}}`, `{{site.url}}`,
 *    `{{site.phone}}`, `{{company.legalName}}`, `{{company.address}}`,
 *    `{{stay.checkIn}}`, `{{stay.checkOut}}`, `{{stay.freeCancelDays}}`,
 *    `{{stay.weatherPolicyDays}}` in Markdown prose, inline code and link URLs.
 * 2. `outboundLinks`: ensures external `http(s)` links inside Markdown open in
 *    a new tab with `rel="noopener noreferrer"` (plus `sponsored nofollow` for
 *    domains listed in `site.affiliateHosts`).
 */
import type { MdastPluginDefinition, HastPluginDefinition } from 'satteri';
import { site } from '../site.config';

const values: Record<string, string> = {
  'site.name': site.name,
  'site.email': site.email,
  'site.phone': site.phone,
  'site.url': site.url,
  'company.legalName': site.company.legalName,
  'company.address': site.company.address,
  'stay.checkIn': site.stay.checkIn,
  'stay.checkOut': site.stay.checkOut,
  'stay.freeCancelDays': String(site.stay.freeCancelDays),
  'stay.weatherPolicyDays': String(site.stay.weatherPolicyDays),
  name: site.name,
  email: site.email,
  legalName: site.company.legalName,
  address: site.company.address,
};

const pattern = /\{\{\s*([a-zA-Z0-9_.]+)\s*\}\}/g;
const fill = (text: string) => text.replace(pattern, (whole, key: string) => values[key] ?? whole);
const has = (text: string | undefined) => typeof text === 'string' && text.includes('{{');

export const siteTokens: MdastPluginDefinition = {
  name: 'site-tokens',
  text(node, ctx) {
    if (has(node.value)) ctx.setField(node, 'value', fill(node.value));
  },
  inlineCode(node, ctx) {
    if (has(node.value)) ctx.setField(node, 'value', fill(node.value));
  },
  link(node, ctx) {
    let raw = node.url;
    try {
      raw = decodeURI(raw);
    } catch {
      /* preserve raw url */
    }
    if (has(raw)) ctx.setField(node, 'url', fill(raw));
  },
};

export const outboundLinks: HastPluginDefinition = {
  name: 'outbound-links',
  element: {
    filter: ['a'],
    visit(node, ctx) {
      const href = node.properties?.href;
      if (typeof href !== 'string' || !/^https?:\/\//i.test(href)) return;
      const host = new URL(href).host;
      if (host === new URL(site.url).host) return;
      const sponsored = site.affiliateHosts.some((h) => host === h || host.endsWith('.' + h));
      ctx.setProperty(node, 'target', '_blank');
      ctx.setProperty(
        node,
        'rel',
        sponsored ? ['sponsored', 'nofollow', 'noopener'] : ['noopener', 'noreferrer'],
      );
    },
  },
};
