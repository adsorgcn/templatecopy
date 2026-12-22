import { site } from '../site.config';

export function formatIsoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function formatDisplayDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    timeZone: 'UTC',
  });
}

export function decorateExternalLinks(html: string): string {
  const siteOrigin = site.url.replace(/\/$/, '');
  const affiliateSet = new Set((site.affiliateHosts || []).map((h) => h.toLowerCase()));

  return html.replace(/<a\s+([^>]*?)href=(["'])(https?:\/\/[^"']+)\2([^>]*)>/gi, (full, before, quote, href, after) => {
    if (siteOrigin && href.startsWith(siteOrigin)) return full;
    let host = '';
    try {
      host = new URL(href).hostname.toLowerCase();
    } catch {}
    const relVal = affiliateSet.has(host) ? 'sponsored nofollow noopener' : 'noopener';
    const cleanedBefore = before.replace(/\b(target|rel)=(["'])[^"']*\2\s*/gi, '');
    const cleanedAfter = after.replace(/\b(target|rel)=(["'])[^"']*\2\s*/gi, '');
    return `<a ${cleanedBefore}href=${quote}${href}${quote} target="_blank" rel="${relVal}"${cleanedAfter}>`;
  });
}

export function injectLegalTokens(text: string): string {
  const cleanUrl = site.url.replace(/\/$/, '');
  const pairs: [string, string][] = [
    ['site.name', site.name],
    ['site.email', site.email],
    ['site.url', cleanUrl],
    ['company.legalName', site.company.legalName],
    ['company.address', site.company.address],
  ];

  let out = text;
  for (const [key, val] of pairs) {
    out = out.replaceAll(`{{${key}}}`, val);
    out = out.replaceAll(`%7B%7B${key}%7D%7D`, val);
    out = out.replaceAll(`%7b%7b${key}%7d%7d`, val);
  }
  return decorateExternalLinks(out);
}
