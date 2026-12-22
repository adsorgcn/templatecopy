/** Structured data (JSON-LD) builders for PodcastSeries, PodcastEpisode, FAQPage, Organization and BreadcrumbList. */
import { site } from '../site.config';
import { absolute, parseTimecode } from './util';

const orgId = `${site.url}/#organization`;
const seriesId = `${site.url}/#podcast-series`;

export const organization = () => ({
  '@type': 'Organization',
  '@id': orgId,
  name: site.company.legalName,
  alternateName: site.name,
  url: site.url + '/',
  logo: absolute('/favicon.svg'),
  email: site.email,
  foundingDate: String(site.company.founded),
  sameAs: site.social.map((s) => s.href),
});

export const website = () => ({
  '@type': 'WebSite',
  '@id': `${site.url}/#website`,
  name: site.name,
  url: site.url + '/',
  description: site.description,
  publisher: { '@id': orgId },
  inLanguage: site.lang,
});

export const podcastSeries = () => ({
  '@type': 'PodcastSeries',
  '@id': seriesId,
  name: site.name,
  description: site.description,
  url: site.url + '/',
  webFeed: absolute('/episodes/rss.xml'),
  inLanguage: site.lang,
  publisher: { '@id': orgId },
});

export function podcastEpisode(ep: {
  title: string;
  description: string;
  episodeNumber: number;
  season: number;
  date: Date;
  duration: string;
  path: string;
  audioUrl?: string;
  guestName?: string;
}) {
  const secs = parseTimecode(ep.duration);
  const mins = Math.floor(secs / 60);
  const rem = secs % 60;
  return {
    '@type': 'PodcastEpisode',
    name: ep.title,
    description: ep.description,
    episodeNumber: ep.episodeNumber,
    partOfSeason: {
      '@type': 'PodcastSeason',
      seasonNumber: ep.season,
    },
    partOfSeries: { '@id': seriesId },
    datePublished: ep.date.toISOString(),
    timeRequired: `PT${mins}M${rem}S`,
    url: absolute(ep.path),
    ...(ep.audioUrl
      ? {
          associatedMedia: {
            '@type': 'MediaObject',
            contentUrl: ep.audioUrl.startsWith('http') ? ep.audioUrl : absolute(ep.audioUrl),
          },
        }
      : {}),
    ...(ep.guestName
      ? {
          actor: [{ '@type': 'Person', name: ep.guestName }],
        }
      : {}),
  };
}

export const breadcrumbs = (items: { label: string; href: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.label,
    item: absolute(item.href),
  })),
});

export const faqPage = (items: { question: string; answer: string }[]) => ({
  '@type': 'FAQPage',
  mainEntity: items.map((q) => ({
    '@type': 'Question',
    name: q.question,
    acceptedAnswer: { '@type': 'Answer', text: q.answer },
  })),
});

export const webPage = (
  type: 'AboutPage' | 'ContactPage' | 'WebPage' | 'CollectionPage',
  name: string,
  path: string,
) => ({
  '@type': type,
  name,
  url: absolute(path),
  isPartOf: { '@id': `${site.url}/#website` },
});
