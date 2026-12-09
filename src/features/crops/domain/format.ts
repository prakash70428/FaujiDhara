import type { Month, RangeFt } from './types';

/** Under 1 ft we show inches (2–4 in), above that feet with one decimal (2.5–3 ft). */
export function formatFeet([min, max]: RangeFt): string {
  if (max < 1) {
    const a = Math.max(1, Math.round(min * 12));
    const b = Math.max(a, Math.round(max * 12));
    return a === b ? `${a} in` : `${a}–${b} in`;
  }
  const fmt = (n: number) => (n >= 10 ? String(Math.round(n)) : String(Math.round(n * 10) / 10));
  const a = fmt(min);
  const b = fmt(max);
  return a === b ? `${a} ft` : `${a}–${b} ft`;
}

/**
 * Groups months into ranges: [10, 11, 12] → "Oct–Dec", [2, 6] → "Feb, Jun",
 * all 12 → `allYear`. Month names come from the caller, so this stays language-free.
 */
export function formatMonths(
  months: readonly Month[],
  label: (m: Month) => string,
  allYear: string,
): string {
  if (months.length === 0) return '—';
  if (months.length === 12) return allYear;
  const sorted = [...months].sort((a, b) => a - b);
  const groups: Month[][] = [];
  for (const m of sorted) {
    const last = groups[groups.length - 1];
    if (last && last[last.length - 1] === m - 1) last.push(m);
    else groups.push([m]);
  }
  return groups
    .map((g) => (g.length === 1 ? label(g[0]!) : `${label(g[0]!)}–${label(g[g.length - 1]!)}`))
    .join(', ');
}
