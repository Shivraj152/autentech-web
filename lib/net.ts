/**
 * Network capability helpers per §8 & §23.1
 */

export function isSlowConnection(): boolean {
  if (typeof navigator === 'undefined') return false;

  const conn = (navigator as unknown as {
    connection?: {
      saveData?: boolean;
      effectiveType?: 'slow-2g' | '2g' | '3g' | '4g';
    };
  }).connection;

  if (!conn) return false;

  if (conn.saveData) return true;

  if (conn.effectiveType === 'slow-2g' || conn.effectiveType === '2g' || conn.effectiveType === '3g') {
    return true;
  }

  return false;
}
