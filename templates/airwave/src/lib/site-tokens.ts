/**
 * Markdown plugins wired up in astro.config.ts via @astrojs/markdown-satteri:
 * 1) siteTokens: expands {{site.name}}, {{site.email}}, {{site.url}},
 *    {{site.sponsors}}, {{site.members}}, {{company.legalName}}, {{company.address}}
 *    inside Markdown bodies and links at build time.
 * 2) outboundLinks: opens external links in a new tab with rel="noopener", and marks
 *    hosts listed in site.affiliateHosts with rel="sponsored noopener".
 */
import type { MdastPluginDefinition, HastPluginDefinition } from 'satteri';
import { site } from '../site.config';

const values: Record<string, string> = {
  'site.name': site.name,
  'site.email': site.email,
  'site.url': site.url,
  'site.studio': site.emails.studio || site.email,
  'site.sponsors': site.emails.sponsors || site.email,
  'site.members': site.emails.members || site.email,
  'company.legalName': site.company.legalName,
  'company.address': site.company.address,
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
      ctx.setProperty(node, 'rel', sponsored ? ['sponsored', 'noopener'] : ['noopener']);
    },
  },
};
