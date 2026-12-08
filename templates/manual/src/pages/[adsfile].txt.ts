// /ads.txt, published only when `adsenseClient` is set in site.config.ts.
import type { APIRoute, GetStaticPaths } from 'astro';
import { site } from '../site.config';

export const getStaticPaths = (() => (site.adsenseClient.trim() ? [{ params: { adsfile: 'ads' } }] : [])) satisfies GetStaticPaths;

export const GET: APIRoute = () => {
  const pub = site.adsenseClient.trim().replace(/^ca-/, '');
  return new Response(`google.com, ${pub}, DIRECT, f08c47fec0942fa0\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
