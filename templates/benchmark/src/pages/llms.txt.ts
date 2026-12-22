import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../site.config';

// Plain-text index of benchmarked contenders, lab reports, and policies for AI assistants (https://llmstxt.org).
export const GET: APIRoute = async () => {
  const url = (p: string) => `${site.url}${p}`;
  const [contenders, reports, legal] = await Promise.all([
    getCollection('contenders'),
    getCollection('reports', (r) => !r.data.draft),
    getCollection('legal'),
  ]);

  const sortedContenders = [...contenders].sort((a, b) => a.data.p99Ms - b.data.p99Ms);
  const sortedReports = [...reports].sort((a, b) => +b.data.date - +a.data.date);

  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    '## Core Benchmark Pages',
    `- [Home & Live 4-Weight Leaderboard](${url('/')}): interactive weight sliders, Cost-vs-Latency Pareto Frontier, and category winners`,
    `- [Full Filterable Matrix & CSV Export](${url('/leaderboard/')}): filter all ${contenders.length} contenders by category or license and export CSV/JSON`,
    `- [Head-to-Head 14-Dimension Matrix](${url('/compare/')}): compare any 2 or 3 platforms side by side`,
    `- [Methodology & Editorial Firewall](${url('/methodology/')}): bare-metal hardware specs, 50-run 95% CI protocol, and affiliate separation charter`,
    `- [Lab Reports](${url('/reports/')}): deep-dive empirical benchmark dispatches`,
    `- [Raw Dataset Pro & Sponsored Re-Test Queue](${url('/advertise/')}): Parquet/CSV data subscriptions and bare-metal audit slots`,
    `- [About ${site.name}](${url('/about/')}): metrology charter and engineering team`,
    `- [Contact](${url('/contact/')}): reproduction, audit, and commercial desks`,
    '',
    `## Benchmarked Contenders (${site.harness.cycle})`,
    ...sortedContenders.map(
      (c) =>
        `- [${c.data.name} v${c.data.versionTested}](${url(`/reviews/${c.id}/`)}): ${c.data.category} · ${c.data.license} · p99 ${c.data.p99Ms}ms ± ${c.data.p99CiMs}ms · $${c.data.costPerMillion.toFixed(2)}/1M ops`,
    ),
    '',
    '## Empirical Lab Reports',
    ...sortedReports.map(
      (r) => `- [${r.data.title}](${url(`/reports/${r.id}/`)}): ${r.data.description}`,
    ),
    '',
    '## Legal & Disclosure Policies',
    ...legal.map((l) => `- [${l.data.title}](${url(`/${l.id}/`)}): ${l.data.description}`),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
