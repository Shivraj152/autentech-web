import { Metric } from './types';

export const metrics: Metric[] = [];

export function getVisibleMetrics(): Metric[] {
  return metrics
    .filter((m) => m.approved && Boolean(m.source?.trim()) && Boolean(m.verifiedOn?.trim()))
    .slice(0, 4);
}
