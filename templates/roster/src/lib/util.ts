/** Shared formatting, link, pay-band, and UTC overlap helpers. */
import { site } from '../site.config';

export type Discipline = 'engineering' | 'design' | 'product' | 'data';

export const DISCIPLINES: Record<
  Discipline,
  { id: Discipline; label: string; code: string; summary: string; hex: string }
> = {
  engineering: {
    id: 'engineering',
    label: 'Engineering',
    code: 'ENG',
    summary: 'Systems, backend, frontend, graphics, and infrastructure roles.',
    hex: '#5EB8FF',
  },
  design: {
    id: 'design',
    label: 'Design',
    code: 'DES',
    summary: 'Product design, design systems, CAD interfaces, and cartography.',
    hex: '#F08C6C',
  },
  product: {
    id: 'product',
    label: 'Product',
    code: 'PRD',
    summary: 'Technical product management, dispatch workflows, and platform strategy.',
    hex: '#7CE0A3',
  },
  data: {
    id: 'data',
    label: 'Data',
    code: 'DAT',
    summary: 'Analytics engineering, forecasting models, and telemetry pipelines.',
    hex: '#D99BFF',
  },
};

export const DISCIPLINE_LIST = Object.values(DISCIPLINES);

/** True when a URL points outside `site.url`. */
export const isExternal = (href: string) => /^https?:\/\//i.test(href) && !href.startsWith(site.url);

/** Safe external link attributes: target="_blank" and rel="noopener" (or sponsored). */
export function linkAttrs(href: string, sponsored = false) {
  if (!isExternal(href)) return {};
  return {
    target: '_blank',
    rel: sponsored ? 'sponsored nofollow noopener' : 'noopener',
  };
}

/** Canonical absolute URL for SEO & JSON-LD. */
export const absolute = (path: string) => new URL(path, site.url + '/').href;

/** Format 175000 -> "$175k". */
export const formatK = (usd: number) => `${site.payments.symbol}${Math.round(usd / 1000)}k`;

/** Format (165000, 195000) -> "$165k–$195k". */
export const formatBand = (minUsd: number, maxUsd: number) => `${formatK(minUsd)}–${formatK(maxUsd)}`;

/** Format 175000 -> "$175,000". */
export const formatUsd = (usd: number) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: site.payments.currency,
    maximumFractionDigits: 0,
  }).format(usd);

/** Format -5 -> "UTC-5", 0 -> "UTC+0", 2 -> "UTC+2". */
export const formatUtc = (offset: number) => `UTC${offset >= 0 ? `+${offset}` : offset}`;

/** Format (-8, 2) -> "UTC-8 to UTC+2". */
export const formatUtcSpan = (min: number, max: number) => `${formatUtc(min)} to ${formatUtc(max)}`;

/** Format 13 -> "13:00". */
export const padHour = (h: number) => `${String(((h % 24) + 24) % 24).padStart(2, '0')}:00`;

/** Format Date -> "18 Dec 2026". */
export const shortDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

/** Format Date -> "18 Dec". */
export const briefDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', timeZone: 'UTC' });

/** Format Date -> "2026-12-18". */
export const isoDate = (d: Date) => d.toISOString().slice(0, 10);

/** Estimated reading minutes for Markdown body. */
export function readMinutes(body = '') {
  const words = body.replace(/```[\s\S]*?```/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 225));
}

export type HourBlockState = 'overlap' | 'team' | 'you' | 'off';

/**
 * Computes the 24-hour local workday overlap between a visitor at `visitorUtc`
 * (working 09:00–17:00 local time) and a team's synchronous core window in UTC.
 */
export function computeOverlap(
  visitorUtc: number,
  teamCoreStartUtc: number,
  teamCoreEndUtc: number,
  utcMin: number,
  utcMax: number,
  minOverlapHours: number,
) {
  const blocks: HourBlockState[] = [];
  const sharedHours: number[] = [];

  for (let localHour = 0; localHour < 24; localHour++) {
    const inWorkday = localHour >= 9 && localHour < 17;
    const utcHour = (((localHour - visitorUtc) % 24) + 24) % 24;
    const inTeam =
      teamCoreStartUtc < teamCoreEndUtc
        ? utcHour >= teamCoreStartUtc && utcHour < teamCoreEndUtc
        : utcHour >= teamCoreStartUtc || utcHour < teamCoreEndUtc;

    if (inWorkday && inTeam) {
      blocks.push('overlap');
      sharedHours.push(localHour);
    } else if (inTeam) {
      blocks.push('team');
    } else if (inWorkday) {
      blocks.push('you');
    } else {
      blocks.push('off');
    }
  }

  const overlapHours = sharedHours.length;
  let windowLabel = '0h sync · async only';
  if (overlapHours > 0) {
    const first = sharedHours[0];
    const last = sharedHours[sharedHours.length - 1] + 1;
    windowLabel = `${overlapHours}h overlap · ${padHour(first)}–${padHour(last)} your time`;
  }

  const inUtcSpan = visitorUtc >= utcMin && visitorUtc <= utcMax;
  const meetsOverlap = overlapHours >= minOverlapHours;

  return {
    overlapHours,
    blocks,
    windowLabel,
    inUtcSpan,
    meetsOverlap,
    qualifies: inUtcSpan && meetsOverlap,
  };
}

/**
 * Computes pay-band bar geometry and headroom status against `askK`.
 */
export function computePayPosition(
  askK: number,
  salaryMinUsd: number,
  salaryMaxUsd: number,
  scaleMinK: number = site.horizonDefaults.scaleMinK,
  scaleMaxK: number = site.horizonDefaults.scaleMaxK,
) {
  const minK = Math.round(salaryMinUsd / 1000);
  const maxK = Math.round(salaryMaxUsd / 1000);
  const span = scaleMaxK - scaleMinK;

  const barLeftPct = Math.max(0, Math.min(100, ((minK - scaleMinK) / span) * 100));
  const barRightPct = Math.max(barLeftPct + 2, Math.min(100, ((maxK - scaleMinK) / span) * 100));
  const barWidthPct = barRightPct - barLeftPct;
  const tickLeftPct = Math.max(0, Math.min(100, ((askK - scaleMinK) / span) * 100));

  const matchesPay = askK <= maxK;
  let status: 'clears' | 'in-band' | 'above-band';
  let readout: string;

  if (askK < minK) {
    status = 'clears';
    readout = `Clears ask · +$${minK - askK}k floor`;
  } else if (askK <= maxK) {
    status = 'in-band';
    readout = askK === maxK ? 'At band ceiling' : `In band · +$${maxK - askK}k headroom`;
  } else {
    status = 'above-band';
    readout = `Above band · -$${askK - maxK}k`;
  }

  return {
    minK,
    maxK,
    barLeftPct,
    barWidthPct,
    tickLeftPct,
    matchesPay,
    status,
    readout,
  };
}
