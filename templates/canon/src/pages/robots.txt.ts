import type { APIRoute } from 'astro';
import { site, isDemoDomain } from '../site.config';

export const GET: APIRoute = () => {
  const body = isDemoDomain
    ? `User-agent: *\nDisallow: /\n`
    : `User-agent: *\nAllow: /\n\nSitemap: ${site.url.replace(/\/$/, '')}/sitemap-index.xml\n`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
