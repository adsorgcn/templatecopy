// Links to other websites always open in a new tab. Paid or affiliate links
// also carry rel="sponsored nofollow" so search engines read them correctly.
import { site } from '../site.config';

export function isExternal(href: string) {
  return /^https?:\/\//i.test(href) && !href.startsWith(site.url);
}

export function ext(href: string, sponsored = false) {
  if (!isExternal(href)) return {};
  return { target: '_blank', rel: sponsored ? 'sponsored nofollow noopener' : 'noopener' };
}
