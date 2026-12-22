/**
 * Pure composite scoring & Cost-vs-Latency Pareto Frontier calculations.
 * Shared across server-rendered Astro components and client-side interactive re-ranking.
 */

export interface Weights {
  speed: number;
  cost: number;
  reliability: number;
  openness: number;
}

export interface Preset {
  id: string;
  label: string;
  note: string;
  weights: Weights;
}

export const DEFAULT_WEIGHTS: Weights = {
  speed: 35,
  cost: 30,
  reliability: 20,
  openness: 15,
};

export const WORKLOAD_PRESETS: Preset[] = [
  {
    id: 'balanced',
    label: 'Balanced Harness',
    note: 'Default lab baseline (35 / 30 / 20 / 15)',
    weights: { speed: 35, cost: 30, reliability: 20, openness: 15 },
  },
  {
    id: 'realtime',
    label: 'Low-Latency Realtime',
    note: 'Prioritizes p99 tail latency & cold start',
    weights: { speed: 65, cost: 10, reliability: 20, openness: 5 },
  },
  {
    id: 'budget',
    label: 'Bootstrapped Budget',
    note: 'Prioritizes $/1M ops, idle floor & egress',
    weights: { speed: 15, cost: 60, reliability: 15, openness: 10 },
  },
  {
    id: 'enterprise',
    label: 'Strict Enterprise',
    note: 'Prioritizes multi-region RPO & 90-day uptime',
    weights: { speed: 20, cost: 10, reliability: 60, openness: 10 },
  },
  {
    id: 'open',
    label: 'Self-Hosted Open',
    note: 'Prioritizes OSI license & zero lock-in export',
    weights: { speed: 15, cost: 20, reliability: 15, openness: 50 },
  },
];

export interface ScorableContender {
  slug: string;
  speedScore: number;
  costScore: number;
  reliabilityScore: number;
  opennessScore: number;
  costPerMillion: number;
  p99Ms: number;
}

/** Computes weighted composite score (0.0 – 100.0) rounded to 1 decimal place. */
export function computeCompositeScore(c: ScorableContender, w: Weights): number {
  const total = w.speed + w.cost + w.reliability + w.openness;
  const eff = total > 0 ? w : { speed: 25, cost: 25, reliability: 25, openness: 25 };
  const sum = eff.speed + eff.cost + eff.reliability + eff.openness;
  const raw =
    (c.speedScore * eff.speed +
      c.costScore * eff.cost +
      c.reliabilityScore * eff.reliability +
      c.opennessScore * eff.openness) /
    sum;
  return Math.round(raw * 10) / 10;
}

/**
 * Computes the non-dominated Cost-vs-p99 Pareto Frontier for a given list of contenders.
 * Lower `costPerMillion` AND lower `p99Ms` dominate higher values.
 * Returns ordered frontier points sorted by `costPerMillion` ascending (and `p99Ms` descending).
 */
export function computeParetoFrontier<T extends ScorableContender>(items: T[]): T[] {
  const nonDominated = items.filter(
    (candidate) =>
      !items.some(
        (other) =>
          other.slug !== candidate.slug &&
          other.costPerMillion <= candidate.costPerMillion &&
          other.p99Ms <= candidate.p99Ms &&
          (other.costPerMillion < candidate.costPerMillion || other.p99Ms < candidate.p99Ms),
      ),
  );
  return nonDominated.sort((a, b) => a.costPerMillion - b.costPerMillion || b.p99Ms - a.p99Ms);
}
