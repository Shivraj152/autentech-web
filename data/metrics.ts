import { Metric } from './types';

// Honest by default: empty array until verified with source and verifiedOn date (§5.7)
export const metrics: Metric[] = [];

export function getVisibleMetrics(): Metric[] {
  return metrics
    .filter((m) => m.approved && Boolean(m.source?.trim()) && Boolean(m.verifiedOn?.trim()))
    .slice(0, 4);
}
