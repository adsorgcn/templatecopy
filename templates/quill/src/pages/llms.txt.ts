// llms.txt — a plain-text map of the site for AI assistants and other readers.
import { site } from '../site.config';
import { allPosts, allTopics, allAuthors, allEpisodes } from '../lib/content';

export async function GET() {
  const [posts, topics, authors, episodes] = await Promise.all([allPosts(), allTopics(), allAuthors(), allEpisodes()]);
  const u = (path: string) => `${site.url}${path}`;
  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    '## Main pages',
    `- [Front page](${u('/')}): the latest essay, recent issues, topics, the podcast and the newsletter`,
    `- [Archive](${u('/posts/')}): every essay, newest first`,
    `- [Topics](${u('/topics/')}): ${topics.map((t) => t.data.name).join(', ')}`,
    `- [Contributors](${u('/authors/')}): the people who write and record ${site.name}`,
    `- [${site.podcast.name}](${u('/podcast/')}): ${site.podcast.description}`,
    `- [${site.newsletter.name}](${u('/newsletter/')}): the weekly email, ${site.newsletter.schedule.toLowerCase()}`,
    `- [Membership](${u('/membership/')}): plans and prices for reader support`,
    `- [About](${u('/about/')}): history and editorial standards`,
    `- [Contact](${u('/contact/')}): letters, pitches and corrections`,
    `- [RSS](${u('/rss.xml')}): feed of all essays`,
    '',
    '## Essays',
    ...posts.map((p) => `- [${p.data.title}](${u(`/posts/${p.id}/`)}): ${p.data.dek}`),
    '',
    '## Topics',
    ...topics.map((t) => `- [${t.data.name}](${u(`/topics/${t.id}/`)}): ${t.data.summary}`),
    '',
    '## Podcast episodes',
    ...episodes.map((e) => `- [${e.data.number}. ${e.data.title}](${u(`/podcast/${e.id}/`)}): ${e.data.summary}`),
    '',
    '## Contributors',
    ...authors.map((a) => `- [${a.data.name}](${u(`/authors/${a.id}/`)}): ${a.data.role}. ${a.data.short}`),
    '',
    '## Policies',
    `- [Privacy](${u('/privacy/')}) · [Terms](${u('/terms/')}) · [Refunds](${u('/refund/')})`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
