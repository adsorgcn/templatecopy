import type { APIRoute } from 'astro';
import { site, isPlaceholderDomain } from '../site.config';

export const GET: APIRoute = () => {
  const txt = isPlaceholderDomain
    ? 'User-agent: *\nDisallow: /\n'
    : `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap-index.xml\n`;
  return new Response(txt, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
