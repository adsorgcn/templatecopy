import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../site.config';

// Plain-text index of the site for LLM agents (https://llmstxt.org).
export const GET: APIRoute = async () => {
  const url = (p: string) => `${site.url}${p}`;
  const [services, controls, blog, changelog, legal] = await Promise.all([
    getCollection('services'),
    getCollection('controls'),
    getCollection('blog', (p) => !p.data.draft),
    getCollection('changelog'),
    getCollection('legal'),
  ]);
  const byDate = <T extends { data: { date: Date } }>(a: T, b: T) => +b.data.date - +a.data.date;

  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    '## Main pages',
    `- [Home](${url('/')}): interactive 90-day multi-region heartbeat scrubber, quorum incident drill, capabilities and SLA calculator`,
    `- [System Status](${url('/status/')}): live status across 6 core service planes, regional ASN latency benchmarks and 90-day postmortem archive`,
    `- [Trust Center](${url('/trust/')}): continuous security controls matrix, envelope KMS posture, sub-processor register and vulnerability disclosure policy`,
    `- [Pricing](${url('/pricing/')}): monthly/annual endpoint plans, check interval calculator and full capability comparison`,
    `- [Changelog](${url('/changelog/')}): numbered probe engine and governance releases`,
    `- [Blog](${url('/blog/')}): technical articles on BGP quorum monitoring, honest postmortems, TLS renewal traps and Trust Centers`,
    `- [About](${url('/about/')}): company thesis, operational invariants and leadership team`,
    `- [Contact](${url('/contact/')}): sales, engineering support and security audit report requests`,
    '',
    '## Monitored Service Planes',
    ...services
      .sort((a, b) => a.data.position - b.data.position)
      .map((s) => `- [${s.data.name}](${url(`/status/#${s.data.id}`)}): ${s.data.uptime90d} 90d SLA — ${s.data.note}`),
    '',
    '## Continuous Security Controls',
    ...controls
      .sort((a, b) => a.data.position - b.data.position)
      .map((c) => `- [${c.data.id}: ${c.data.title}](${url('/trust/#controls')}): ${c.data.specification}`),
    '',
    '## Reliability & Security Blog',
    ...blog.sort(byDate).map((p) => `- [${p.data.title}](${url(`/blog/${p.id}/`)}): ${p.data.description}`),
    '',
    '## Changelog',
    ...changelog
      .sort(byDate)
      .map((c) => `- [v${c.data.version}: ${c.data.title}](${url(`/changelog/${c.id}/`)}): ${c.data.summary}`),
    '',
    '## Policies',
    ...legal.map((l) => `- [${l.data.title}](${url(`/${l.id}/`)}): ${l.data.description}`),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
