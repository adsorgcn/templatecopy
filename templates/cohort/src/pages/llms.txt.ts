// /llms.txt: a plain-text map of the site for AI assistants and agents.
import { getCollection } from 'astro:content';
import { site } from '../site.config';
import { allCourses, allPaths, allTeachers, nextCohort } from '../lib/courses';
import { money } from '../lib/format';

export async function GET() {
  const u = (p: string) => `${site.url}${p}`;
  const courses = await allCourses();
  const paths = await allPaths();
  const teachers = await allTeachers();
  const posts = (await getCollection('posts', (p) => !p.data.draft)).sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());
  const legal = (await getCollection('legal')).sort((a, b) => a.data.order - b.data.order);
  const fillName = (s: string) => s.replaceAll('%SITE_NAME%', site.name).replaceAll('%REFUND_DAYS%', String(site.payments.refundDays));

  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    `Live, small-group cohort courses. Each course has fixed start dates, a seat limit, live sessions every week, written feedback on every assignment and a demo day. Contact: ${site.email}.`,
    '',
    '## Main pages',
    `- [Home](${u('/')}): what the school is, featured courses, how a cohort works, next start dates`,
    `- [Courses](${u('/courses/')}): every course with length, weekly hours, level, next start date and price`,
    `- [Learning paths](${u('/paths/')}): three-course bundles in a recommended order`,
    `- [Teachers](${u('/teachers/')}): who teaches each course`,
    `- [Pricing](${u('/pricing/')}): single courses, Season Pass and team plans, with a comparison table`,
    `- [Journal](${u('/blog/')}): practical articles by the teachers`,
    `- [About](${u('/about/')}): how and why the school runs small cohorts`,
    `- [Contact](${u('/contact/')}): email and contact form`,
    '',
    '## Courses',
    ...courses.map((c) => {
      const n = nextCohort(c);
      return `- [${c.data.title}](${u(`/courses/${c.id}/`)}): ${c.data.summary} ${c.data.weeks} weeks, ${c.data.level}, ${money(c.data.price)}${n ? `, next start ${n.start.toISOString().slice(0, 10)}` : ''}.`;
    }),
    '',
    '## Learning paths',
    ...paths.map((p) => `- [${p.data.title}](${u(`/paths/${p.id}/`)}): ${p.data.summary} ${money(p.data.price)} for ${p.data.courses.length} courses.`),
    '',
    '## Teachers',
    ...teachers.map((t) => `- [${t.data.name}](${u(`/teachers/${t.id}/`)}): ${t.data.role}, ${t.data.location}.`),
    '',
    '## Journal',
    ...posts.map((p) => `- [${p.data.title}](${u(`/blog/${p.id}/`)}): ${p.data.description}`),
    '',
    '## Policies',
    ...legal.map((l) => `- [${l.data.title}](${u(`/${l.id}/`)}): ${fillName(l.data.description)}`),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
