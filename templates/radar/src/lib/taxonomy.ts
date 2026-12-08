/** Fixed vocabularies shared by the content schema and the pages. */

/** Price bands, from the centre of the scope outwards. */
export const PRICE_BANDS = ['free', 'freemium', 'trial', 'paid'] as const;
export type PriceBand = (typeof PRICE_BANDS)[number];

export const PRICE_LABEL: Record<PriceBand, string> = {
  free: 'Free',
  freemium: 'Freemium',
  trial: 'Free trial',
  paid: 'Paid',
};

/** What each band means, used in filter tooltips and the legend. */
export const PRICE_HINT: Record<PriceBand, string> = {
  free: 'Free to use, no paid tier needed',
  freemium: 'Useful free tier, paid upgrades',
  trial: 'Time-limited trial, then paid',
  paid: 'Paid from the first day',
};

export const PLATFORMS = ['web', 'desktop', 'mobile', 'cli', 'api', 'extension', 'self-hosted'] as const;
export type Platform = (typeof PLATFORMS)[number];

export const PLATFORM_LABEL: Record<Platform, string> = {
  web: 'Web app',
  desktop: 'Desktop app',
  mobile: 'Mobile app',
  cli: 'Command line',
  api: 'API',
  extension: 'Browser extension',
  'self-hosted': 'Self-hosted',
};

/** Shapes available for the drawn tool logos (see src/components/ToolGlyph.astro). */
export const GLYPH_MARKS = [
  'ring', 'waves', 'dots', 'sine', 'half', 'orbit', 'stack', 'spark',
  'notch', 'bars', 'prism', 'lens', 'plus', 'steps', 'key', 'slash',
] as const;
export type GlyphMark = (typeof GLYPH_MARKS)[number];
