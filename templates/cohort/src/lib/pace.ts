// The pace planner's arithmetic. Runs at build time (first render, no JS needed)
// and in the browser (when the slider moves), so both always agree.

export interface PaceInput {
  /** total effort for the course, in hours (weeks × recommended hours) */
  totalHours: number;
  /** length of the live cohort, in weeks */
  cohortWeeks: number;
  /** recommended hours per week */
  recommended: number;
  /** chapter lengths in minutes (they set the proportions of the route) */
  chapters: number[];
  /** ISO date of the next cohort start, if there is one */
  start?: string;
  locale: string;
  accessMonths: number;
}

export interface PaceWeek {
  n: number;
  /** fraction of the route where this week ends (0–1) */
  end: number;
  /** chapter numbers (1-based) this week touches */
  chapters: number[];
  /** true once the week falls after demo day */
  late: boolean;
}

export interface PacePlan {
  hours: number;
  weeks: PaceWeek[];
  onPace: boolean;
  spare: number;
  lateWeeks: number;
  /** fraction of the route reached on demo day */
  demoDay: number;
  headline: string;
  detail: string;
}

const MS_WEEK = 7 * 24 * 3600 * 1000;

function fmtDate(iso: string | undefined, addWeeks: number, locale: string) {
  if (!iso) return '';
  const d = new Date(new Date(iso).getTime() + addWeeks * MS_WEEK);
  return new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', timeZone: 'UTC' }).format(d);
}

const words = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
const say = (n: number) => (n >= 0 && n < words.length ? words[n] : String(n));
const plural = (n: number, w: string) => `${say(n)} ${w}${n === 1 ? '' : 's'}`;

export function plan(input: PaceInput, hours: number): PacePlan {
  const { totalHours, cohortWeeks, recommended, chapters, start, locale, accessMonths } = input;
  const total = chapters.reduce((a, b) => a + b, 0) || 1;
  const bounds: number[] = [];
  chapters.reduce((acc, m) => {
    bounds.push((acc + m) / total);
    return acc + m;
  }, 0);

  const onPace = hours >= recommended - 1e-9;
  // On pace you move with the cohort: one leg per cohort week.
  // Behind pace you cover `hours` of the route each week until it is done.
  const perWeek = onPace ? 1 / cohortWeeks : hours / totalHours;
  const count = onPace ? cohortWeeks : Math.ceil(totalHours / hours - 1e-9);

  const weeks: PaceWeek[] = [];
  for (let n = 1; n <= count; n++) {
    const from = (n - 1) * perWeek;
    const end = Math.min(1, n * perWeek);
    const touched: number[] = [];
    let prev = 0;
    bounds.forEach((b, i) => {
      if (Math.min(b, end) - Math.max(prev, from) > 0.004) touched.push(i + 1);
      prev = b;
    });
    weeks.push({ n, end, chapters: touched, late: n > cohortWeeks });
  }

  const lateWeeks = Math.max(0, count - cohortWeeks);
  const spare = Math.max(0, Math.round((hours - recommended) * 10) / 10);
  const demoDay = onPace ? 1 : Math.min(1, cohortWeeks * perWeek);
  const finish = fmtDate(start, count, locale);

  let headline: string;
  let detail: string;
  if (onPace) {
    headline = finish
      ? `You reach the summit with your cohort, on ${finish}.`
      : `You reach the summit with your cohort, in ${plural(cohortWeeks, 'week')}.`;
    detail =
      spare > 0
        ? `That leaves about ${spare} spare ${spare === 1 ? 'hour' : 'hours'} a week for office hours, peer reviews or going deeper.`
        : `That is exactly the recommended pace: the live sessions plus the week's assignment.`;
  } else {
    headline = finish
      ? `You reach the summit on ${finish}, ${plural(lateWeeks, 'week')} after demo day.`
      : `The route takes you ${plural(count, 'week')}, ${plural(lateWeeks, 'week')} longer than the cohort.`;
    detail = `That is fine. Recordings and feedback stay open for ${accessMonths} months, so you keep walking after the cohort ends.`;
  }

  return { hours, weeks, onPace, spare, lateWeeks, demoDay, headline, detail };
}

/** "Ch. 2–3" style label for a week */
export function chapterLabel(chapters: number[]) {
  if (!chapters.length) return 'Review';
  if (chapters.length === 1) return `Ch. ${chapters[0]}`;
  return `Ch. ${chapters[0]}–${chapters[chapters.length - 1]}`;
}
