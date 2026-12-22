import { site } from '../site.config';

export function renderEntryHtml(entry: { rendered?: { html: string } }): string {
  let html = entry.rendered?.html ?? '';
  const siteOrigin = site.url.replace(/\/$/, '');

  const tokens: Record<string, string> = {
    '{{site.name}}': site.name,
    '{{site.email}}': site.email,
    '%7B%7Bsite.email%7D%7D': site.email,
    '{{site.url}}': siteOrigin,
    '%7B%7Bsite.url%7D%7D': siteOrigin,
    '{{organization.legalName}}': site.organization.legalName,
    '{{organization.address}}': site.organization.address,
    '{{organization.charterCode}}': site.organization.charterCode,
  };

  for (const [token, value] of Object.entries(tokens)) {
    html = html.split(token).join(value);
  }

  const affiliateSet = new Set(site.affiliateHosts.map((h) => h.toLowerCase()));

  html = html.replace(/<a\s+([^>]*?)href=(["'])(https?:\/\/[^"']+)\2([^>]*)>/gi, (full, pre, quote, url, post) => {
    if (url.startsWith(siteOrigin)) return full;
    let isAffiliate = false;
    try {
      isAffiliate = affiliateSet.has(new URL(url).hostname.toLowerCase());
    } catch {}
    const relVal = isAffiliate ? 'sponsored nofollow noopener' : 'noopener';
    const cleanedPre = pre.replace(/\b(target|rel)=["'][^"']*["']\s*/gi, '');
    const cleanedPost = post.replace(/\b(target|rel)=["'][^"']*["']\s*/gi, '');
    return `<a ${cleanedPre}href=${quote}${url}${quote} target="_blank" rel="${relVal}"${cleanedPost}>`;
  });

  return html;
}
