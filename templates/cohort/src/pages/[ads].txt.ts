// /ads.txt only exists once site.ads.adsenseClient is filled in.
import { site } from '../site.config';

export function getStaticPaths() {
  return site.ads.adsenseClient.trim() ? [{ params: { ads: 'ads' } }] : [];
}

export function GET() {
  const publisher = site.ads.adsenseClient.trim().replace(/^ca-/, '');
  return new Response(`google.com, ${publisher}, DIRECT, f08c47fec0942fa0\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
