/**
 * Markdown plugins for satteri, wired in astro.config.ts:
 * - siteTokens: replaces {{site.name}}, {{site.email}}, {{site.phone}}, {{site.url}},
 *   {{site.cancellationHours}}, {{company.legalName}}, {{company.address}} in .md files.
 * - outboundLinks: adds target="_blank" and rel="noopener" (or "sponsored nofollow noopener"
 *   for hosts listed in site.affiliateHosts) to external Markdown links.
 */
import type { MdastPluginDefinition, HastPluginDefinition } from 'satteri';
import { site } from '../site.config';

const values: Record<string, string> = {
  'site.name': site.name,
  'site.email': site.email,
  'site.bookings': site.emails.bookings || site.email,
  'site.billing': site.emails.billing || site.email,
  'site.phone': site.phone,
  'site.url': site.url,
  'site.cancellationHours': String(site.cancellationHours),
  'company.legalName': site.company.legalName,
  'company.address': site.company.address,
  name: site.name,
  email: site.email,
  legalName: site.company.legalName,
  address: site.company.address,
};

const pattern = /\{\{\s*([a-zA-Z.]+)\s*\}\}/g;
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
      /* keep raw */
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
      let host = '';
      try {
        host = new URL(href).host;
      } catch {
        return;
      }
      if (host === new URL(site.url).host) return;
      const sponsored = site.affiliateHosts.some((h) => host === h || host.endsWith('.' + h));
      ctx.setProperty(node, 'target', '_blank');
      ctx.setProperty(node, 'rel', sponsored ? 'sponsored nofollow noopener' : 'noopener');
    },
  },
};
