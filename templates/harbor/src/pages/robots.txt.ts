import type { APIRoute } from 'astro';
import { site, isPlaceholderDomain } from '../site.config';

// Block search indexing while the placeholder domain `example.com` is still active.
export const GET: APIRoute = () => {
  const body = isPlaceholderDomain
    ? 'User-agent: *\nDisallow: /\n'
    : `User-agent: *\nAllow: /\n\nSitemap: ${site.url.replace(/\/$/, '')}/sitemap-index.xml\n`;
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
