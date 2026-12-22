/**
 * Markdown build-time plugins wired in astro.config.ts:
 * 1. siteTokens — replaces {{site.name}}, {{site.email}}, {{company.legalName}},
 *    {{company.address}}, {{release.version}}, {{payments.refundDays}}, etc.
 * 2. outboundLinks — sets target="_blank" and rel="noopener" (plus "sponsored nofollow"
 *    for domains listed in site.affiliateHosts) on every external Markdown link.
 */
import type { MdastPluginDefinition } from 'satteri';
import { site } from '../site.config';

const values: Record<string, string> = {
  'site.name': site.name,
  'site.tagline': site.tagline,
  'site.email': site.email,
  'site.url': site.url,
  'site.support': site.emails.support || site.email,
  'site.licenses': site.emails.licenses || site.email,
  'site.security': site.emails.security || site.email,
  'company.legalName': site.company.legalName,
  'company.address': site.company.address,
  'release.version': site.release.version,
  'payments.refundDays': String(site.payments.refundDays),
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
      /* keep raw */
    }
    if (has(raw)) ctx.setField(node, 'url', fill(raw));
  },
};

type ElementNode = { properties?: Record<string, unknown> };
type HastCtx = {
  setProperty: (node: never, key: string, value: unknown) => void;
};

export const outboundLinks = {
  name: 'outbound-links',
  element: {
    filter: ['a'],
    visit(node: ElementNode, ctx: HastCtx) {
      const href = node.properties?.href;
      if (typeof href !== 'string' || !/^https?:\/\//i.test(href)) return;
      let host = '';
      try {
        host = new URL(href).host;
      } catch {
        return;
      }
      if (host === new URL(site.url).host) return;
      const paid = site.affiliateHosts.some((h) => host === h || host.endsWith('.' + h));
      ctx.setProperty(node as never, 'target', '_blank');
      ctx.setProperty(node as never, 'rel', paid ? ['sponsored', 'nofollow', 'noopener'] : ['noopener']);
    },
  },
};
