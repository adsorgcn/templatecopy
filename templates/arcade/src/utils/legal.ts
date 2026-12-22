import { site } from '../site.config';

export function interpolateSiteTokens(input: string): string {
  return input
    .replaceAll('{{site.name}}', site.name)
    .replaceAll('{{site.email}}', site.email)
    .replaceAll('{{site.url}}', site.url)
    .replaceAll('{{studio.legalName}}', site.studio.legalName)
    .replaceAll('{{studio.shortName}}', site.studio.shortName)
    .replaceAll('{{studio.address}}', site.studio.address);
}
