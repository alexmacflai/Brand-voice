/**
 * Which traits to show as one-tap filters on the browse page.
 *
 * A trait earns a place when it is common enough to be worth a tap and rare
 * enough to narrow the list: it must match at least two brands and no more
 * than `maxShare` of them. The most common of those come first, ties broken by
 * the taxonomy's order. Computed at build time, so the row updates itself as
 * brands are added.
 */
export function quickTraits(
  brandTraits: string[][],
  order: string[],
  { limit = 5, maxShare = 0.6 }: { limit?: number; maxShare?: number } = {},
): string[] {
  const total = brandTraits.length;
  const counts = new Map<string, number>();
  for (const ts of brandTraits) for (const t of ts) counts.set(t, (counts.get(t) ?? 0) + 1);
  return order
    .filter((t) => {
      const c = counts.get(t) ?? 0;
      return c >= 2 && c <= total * maxShare;
    })
    .sort((a, b) => counts.get(b)! - counts.get(a)! || order.indexOf(a) - order.indexOf(b))
    .slice(0, limit);
}
