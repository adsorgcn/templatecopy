import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../site.config';
import { DISCIPLINES, formatBand, formatUtcSpan } from '../lib/util';

export const GET: APIRoute = async () => {
  const url = (p: string) => `${site.url}${p}`;
  const [jobs, companies, blog, legal] = await Promise.all([
    getCollection('jobs'),
    getCollection('companies'),
    getCollection('blog', (p) => !p.data.draft),
    getCollection('legal'),
  ]);

  const companyById = Object.fromEntries(companies.map((c) => [c.id, c.data.name]));
  const sortedJobs = [...jobs].sort((a, b) => Number(b.data.pinned) - Number(a.data.pinned) || +b.data.posted - +a.data.posted);
  const sortedCompanies = [...companies].sort((a, b) => a.data.order - b.data.order);
  const sortedPosts = [...blog].sort((a, b) => +b.data.date - +a.data.date);

  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    '## Main pages',
    `- [Home](${url('/')}): Salary & UTC Timezone Overlap Horizon and featured remote roles`,
    `- [Open Roles](${url('/jobs/')}): Full interactive job board with live pay-band and overlap filtering`,
    `- [Hiring Companies](${url('/companies/')}): Verified remote and hybrid product organizations`,
    `- [Salary Benchmarks](${url('/salaries/')}): P25 to P90 remote base salary guide across 4 disciplines`,
    `- [Post a Role](${url('/post-a-job/')}): Employer listing tiers, verification standards, and live listing preview`,
    `- [Dispatches](${url('/blog/')}): Editorial essays on salary transparency, async handoffs, and interviewing`,
    `- [About](${url('/about/')}): How ${site.name} verifies pay bands and working-hour overlap`,
    `- [Contact](${url('/contact/')}): Editorial, employer, and support contacts`,
    '',
    '## Open roles',
    ...sortedJobs.map((j) => {
      const d = j.data;
      const co = companyById[d.company.id] ?? d.company.id;
      return `- [${d.title} at ${co}](${url(`/jobs/${j.id}/`)}): ${DISCIPLINES[d.discipline].label} · ${d.level} · ${formatBand(d.salaryMin, d.salaryMax)} · ${d.workMode} (${formatUtcSpan(d.utcMin, d.utcMax)})`;
    }),
    '',
    '## Hiring companies',
    ...sortedCompanies.map((c) => `- [${c.data.name}](${url(`/companies/${c.id}/`)}): ${c.data.tagline}`),
    '',
    '## Editorial dispatches',
    ...sortedPosts.map((p) => `- [${p.data.title}](${url(`/blog/${p.id}/`)}): ${p.data.description}`),
    '',
    '## Policies',
    ...legal.map((l) => `- [${l.data.title}](${url(`/${l.id}/`)}): ${l.data.description}`),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
