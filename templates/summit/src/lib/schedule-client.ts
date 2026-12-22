/**
 * Client-side Schedule Builder, Live Clash Detector, Smart Pass Tally & RFC 5545 .ics Exporter.
 * Persists starred session slugs in localStorage across /, /schedule/, /sessions/[slug]/ and /tickets/.
 */

export interface ClientSession {
  id: string;
  code: string;
  title: string;
  summary: string;
  day: string;
  dayCode: string;
  dateIso: string;
  start: string;
  end: string;
  room: string;
  roomCode: string;
  roomName: string;
  track: string;
  speakerName: string;
  speakerOrg: string;
  requiresWorkshop: boolean;
  url: string;
}

export interface ScheduleConfig {
  siteName: string;
  venueName: string;
  venueAddress: string;
  utcOffset: string;
  currencySymbol: string;
  earlyBirdPrice: number;
  conferencePrice: number;
  workshopPrice: number;
}

const STORAGE_KEY = 'gridweek:starred:v1';
const EVENT_NAME = 'gridweek:schedule-change';

export function readStarred(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function writeStarred(ids: string[]): void {
  if (typeof window === 'undefined') return;
  const unique = [...new Set(ids)];
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(unique));
  } catch {
    /* ignore storage quota errors */
  }
  window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: { ids: unique } }));
}

export function toggleStarred(id: string): boolean {
  const current = new Set(readStarred());
  let added = false;
  if (current.has(id)) {
    current.delete(id);
  } else {
    current.add(id);
    added = true;
  }
  writeStarred([...current]);
  return added;
}

export function onScheduleChange(cb: (ids: string[]) => void): () => void {
  const handler = () => cb(readStarred());
  const storageHandler = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) cb(readStarred());
  };
  window.addEventListener(EVENT_NAME, handler);
  window.addEventListener('storage', storageHandler);
  return () => {
    window.removeEventListener(EVENT_NAME, handler);
    window.removeEventListener('storage', storageHandler);
  };
}

function toMins(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return (h || 0) * 60 + (m || 0);
}

/** Finds every starred session that overlaps in time with another starred session on the same day. */
export function detectClashes(sessions: ClientSession[], starredIds: Set<string>) {
  const picked = sessions.filter((s) => starredIds.has(s.id));
  const clashingIds = new Set<string>();
  const pairs: Array<[ClientSession, ClientSession]> = [];

  for (let i = 0; i < picked.length; i++) {
    for (let j = i + 1; j < picked.length; j++) {
      const a = picked[i];
      const b = picked[j];
      if (a.day !== b.day) continue;
      if (toMins(a.start) < toMins(b.end) && toMins(b.start) < toMins(a.end)) {
        clashingIds.add(a.id);
        clashingIds.add(b.id);
        pairs.push([a, b]);
      }
    }
  }
  return { clashingIds, pairs };
}

/** Computes Smart Pass recommendation based on starred talks and Room C workshops. */
export function computePassTally(
  sessions: ClientSession[],
  starredIds: Set<string>,
  cfg: ScheduleConfig,
) {
  const picked = sessions.filter((s) => starredIds.has(s.id));
  const workshops = picked.filter((s) => s.requiresWorkshop).length;
  const talks = picked.length - workshops;

  if (picked.length === 0) {
    return {
      total: 0,
      talks: 0,
      workshops: 0,
      passId: 'early-bird',
      passName: 'Early Bird Conference',
      price: cfg.earlyBirdPrice,
      href: '/tickets/',
      summary: '0 sessions starred — star talks or Room C workshops to match your ideal pass.',
    };
  }

  const talkWord = talks === 1 ? '1 talk' : `${talks} talks`;
  const wsWord = workshops === 1 ? '1 workshop' : `${workshops} workshops`;

  if (workshops > 0) {
    return {
      total: picked.length,
      talks,
      workshops,
      passId: 'workshop',
      passName: 'Full + Workshops Pass',
      price: cfg.workshopPrice,
      href: '/tickets/?pass=workshop',
      summary: `${talkWord} + ${wsWord} selected → Requires Full + Workshops Pass (${cfg.currencySymbol}${cfg.workshopPrice})`,
    };
  }

  return {
    total: picked.length,
    talks,
    workshops: 0,
    passId: 'early-bird',
    passName: 'Early Bird / General Pass',
    price: cfg.earlyBirdPrice,
    href: '/tickets/?pass=early-bird',
    summary: `${talkWord} selected → Covered by Early Bird (${cfg.currencySymbol}${cfg.earlyBirdPrice}) or General (${cfg.currencySymbol}${cfg.conferencePrice})`,
  };
}

/** Escape text per RFC 5545 Section 3.3.11 */
function escapeIcs(str: string): string {
  return str
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');
}

/** Fold long content lines at 73 ASCII chars with CRLF + single space per RFC 5545 Section 3.1 */
function foldIcsLine(line: string): string {
  if (line.length <= 73) return line;
  const chunks: string[] = [];
  let idx = 0;
  chunks.push(line.slice(0, 73));
  idx = 73;
  while (idx < line.length) {
    chunks.push(' ' + line.slice(idx, idx + 72));
    idx += 72;
  }
  return chunks.join('\r\n');
}

/** Convert local YYYY-MM-DD + HH:MM + "+02:00" offset into UTC YYYYMMDDTHHMMSSZ */
function toUtcStamp(dateIso: string, hhmm: string, utcOffset: string): string {
  const d = new Date(`${dateIso}T${hhmm}:00${utcOffset}`);
  return d
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}Z$/, 'Z');
}

/** Builds a standards-compliant RFC 5545 VCALENDAR string for all starred sessions. */
export function buildIcsCalendar(sessions: ClientSession[], cfg: ScheduleConfig): string {
  const stamp = new Date()
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}Z$/, 'Z');

  const sorted = [...sessions].sort((a, b) =>
    `${a.dateIso}T${a.start}`.localeCompare(`${b.dateIso}T${b.start}`),
  );

  const lines: string[] = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    `PRODID:-//${cfg.siteName}//Schedule Builder//EN`,
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    `X-WR-CALNAME:${escapeIcs(cfg.siteName)} Personal Schedule`,
  ];

  for (const s of sorted) {
    const dtStart = toUtcStamp(s.dateIso, s.start, cfg.utcOffset);
    const dtEnd = toUtcStamp(s.dateIso, s.end, cfg.utcOffset);
    const location = `${s.roomName}, ${cfg.venueName}, ${cfg.venueAddress}`;
    const desc = `${s.track.toUpperCase()} · ${s.speakerName} (${s.speakerOrg})\n\n${s.summary}\n\nSession details: ${s.url}`;

    lines.push(
      'BEGIN:VEVENT',
      `UID:${s.id}-${s.dateIso}@gridweek.local`,
      `DTSTAMP:${stamp}`,
      `DTSTART:${dtStart}`,
      `DTEND:${dtEnd}`,
      foldIcsLine(`SUMMARY:${escapeIcs(`[${s.roomCode}] ${s.title} — ${s.speakerName}`)}`),
      foldIcsLine(`LOCATION:${escapeIcs(location)}`),
      foldIcsLine(`DESCRIPTION:${escapeIcs(desc)}`),
      foldIcsLine(`CATEGORIES:${escapeIcs(s.track)}`),
      'STATUS:CONFIRMED',
      'END:VEVENT',
    );
  }

  lines.push('END:VCALENDAR');
  return lines.join('\r\n') + '\r\n';
}

/** Triggers a zero-server browser download of gridweek-schedule.ics */
export function downloadIcsFile(sessions: ClientSession[], cfg: ScheduleConfig, filename = 'gridweek-schedule.ics'): void {
  const ics = buildIcsCalendar(sessions, cfg);
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}
