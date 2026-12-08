// Fills %SITE_NAME%, %SITE_EMAIL%, %SITE_URL% and %REFUND_DAYS% in Markdown
// (legal pages, FAQs, lessons) and in JSON strings with the values from
// site.config.ts, so content never hard-codes the school's name or address.
import { defineMdastPlugin } from 'satteri';
import { site } from '../site.config';

const tokens: Record<string, string> = {
  '%SITE_NAME%': site.name,
  '%SITE_EMAIL%': site.email,
  '%SITE_URL%': site.url,
  '%REFUND_DAYS%': String(site.payments.refundDays),
};

const has = (value: string) => /%(SITE_NAME|SITE_EMAIL|SITE_URL|REFUND_DAYS)%/.test(value);

export const fill = (value: string) =>
  value.replace(/%(SITE_NAME|SITE_EMAIL|SITE_URL|REFUND_DAYS)%/g, (m) => tokens[m] ?? m);

/** Markdown plugin for Astro's default processor (wired up in astro.config.ts). */
export const siteTokens = defineMdastPlugin({
  name: 'site-tokens',
  text(node, ctx) {
    if (has(node.value)) ctx.setField(node, 'value', fill(node.value));
  },
  link(node, ctx) {
    if (has(node.url)) ctx.setField(node, 'url', fill(node.url));
  },
});
