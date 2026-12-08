// Two tiny Markdown plugins for Astro's built-in Markdown processor, wired up
// in astro.config.ts.
//
// siteTokens: write {{name}}, {{email}}, {{legalName}}, {{url}}, {{address}},
//   {{returnsDays}}, {{freeOver}}, {{dispatch}} or {{rate_standard}} in any .md
//   file and the value from src/site.config.ts is filled in at build time.
//   Policies stay in sync with your settings.
// outboundLinks: links to other websites open in a new tab with
//   rel="noopener"; links to hosts in site.affiliateHosts also get
//   rel="sponsored nofollow".
import { site } from '../site.config';

const currency = (n: number) =>
  new Intl.NumberFormat(site.locale, { style: 'currency', currency: site.currency, maximumFractionDigits: 0 }).format(n);

const tokens: Record<string, string> = {
  name: site.name,
  legalName: site.legalName,
  email: site.email,
  url: site.url,
  address: site.address,
  returnsDays: String(site.shipping.returnsDays),
  freeOver: currency(site.shipping.freeOver),
  dispatch: site.shipping.dispatch,
};
// {{rate_standard}}, {{rate_express}} … one token per shipping rate id
for (const r of site.shipping.rates) tokens[`rate_${r.id}`] = currency(r.price);

const fill = (text: string) => text.replace(/\{\{\s*(\w+)\s*\}\}/g, (all, key: string) => tokens[key] ?? all);

// Minimal shapes of the nodes and context we use (the processor passes more).
type Ctx = {
  setField: (node: never, key: string, value: unknown) => void;
  setProperty: (node: never, key: string, value: unknown) => void;
};
type TextNode = { value: string };
type LinkNode = { url: string };
type ElementNode = { properties?: Record<string, unknown> };

export const siteTokens = {
  name: 'site-tokens',
  text(node: TextNode, ctx: Ctx) {
    const v = fill(node.value);
    if (v !== node.value) ctx.setField(node as never, 'value', v);
  },
  link(node: LinkNode, ctx: Ctx) {
    let raw = node.url;
    try {
      raw = decodeURI(raw);
    } catch {
      /* keep as is */
    }
    const v = fill(raw);
    if (v !== raw) ctx.setField(node as never, 'url', v);
  },
};

export const outboundLinks = {
  name: 'outbound-links',
  element: {
    filter: ['a'],
    visit(node: ElementNode, ctx: Ctx) {
      const href = node.properties?.href;
      if (typeof href !== 'string' || !/^https?:\/\//i.test(href)) return;
      const host = new URL(href).host;
      if (host === new URL(site.url).host) return;
      const paid = site.affiliateHosts.some((h) => host === h || host.endsWith('.' + h));
      ctx.setProperty(node as never, 'target', '_blank');
      ctx.setProperty(node as never, 'rel', paid ? ['sponsored', 'nofollow', 'noopener'] : ['noopener', 'noreferrer']);
    },
  },
};
