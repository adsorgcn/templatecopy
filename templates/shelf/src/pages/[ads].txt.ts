// /ads.txt exists only when adsenseClient is set in src/site.config.ts.
import { site } from '../site.config';

export const getStaticPaths = () => (site.adsenseClient.trim() ? [{ params: { ads: 'ads' } }] : []);

export function GET() {
  const pub = site.adsenseClient.trim().replace(/^ca-/, '');
  return new Response(`google.com, ${pub}, DIRECT, f08c47fec0942fa0\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
