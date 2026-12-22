/**
 * Markdown plugins for satteri:
 * 1) siteTokens replaces {{site.name}}, {{site.email}}, {{site.url}}, {{company.legalName}},
 *    {{company.address}}, {{site.valuations}}, {{site.lettings}}, {{site.developers}} at build time.
 * 2) outboundLinks ensures every external link in Markdown opens in a new tab with rel="noopener",
 *    and affiliate hosts listed in site.affiliateHosts receive rel="sponsored nofollow noopener".
 */
import type { MdastPluginDefinition } from 'satteri';
import { site } from '../site.config';

const values: Record<string, string> = {
  'site.name': site.name,
  'site.email': site.email,
  'site.url': site.url,
  'site.valuations': site.emails.valuations || site.email,
  'site.lettings': site.emails.lettings || site.email,
  'site.developers': site.emails.developers || site.email,
  'company.legalName': site.company.legalName,
  'company.address': site.company.address,
  'company.officeHours': site.company.officeHours,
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
      /* preserve raw */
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
      const sponsored = site.affiliateHosts.some((h) => host === h || host.endsWith('.' + h));
      ctx.setProperty(node as never, 'target', '_blank');
      ctx.setProperty(node as never, 'rel', sponsored ? ['sponsored', 'nofollow', 'noopener'] : ['noopener']);
    },
  },
};
