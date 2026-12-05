/**
 * The voice shape: a smooth closed blob with one lobe per dimension.
 * Each lobe reaches further the closer the brand sits to the right-hand pole
 * (funny, casual, irreverent, enthusiastic, expressive), so loud, loose voices
 * are big and spiky and quiet, formal ones are small and round.
 */
import { dimensions, type DimensionId } from './taxonomy.ts';

const radius = (p: number) => 0.34 + (p - 1) * 0.15; // 1 → 0.34, 5 → 0.94

export function voiceShapePath(values: Record<DimensionId, number>, size = 100): string {
  const c = size / 2;
  const pts = dimensions.map((d, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / dimensions.length;
    const r = radius(values[d.id]) * c;
    return [c + r * Math.cos(a), c + r * Math.sin(a)] as const;
  });
  // Closed Catmull-Rom spline through the points, as cubic Béziers.
  const n = pts.length;
  const t = 0.5; // tension: higher is rounder
  const f = (x: number) => Math.round(x * 100) / 100;
  let d = `M${f(pts[0][0])},${f(pts[0][1])}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    const c1 = [p1[0] + ((p2[0] - p0[0]) * t) / 3, p1[1] + ((p2[1] - p0[1]) * t) / 3];
    const c2 = [p2[0] - ((p3[0] - p1[0]) * t) / 3, p2[1] - ((p3[1] - p1[1]) * t) / 3];
    d += ` C${f(c1[0])},${f(c1[1])} ${f(c2[0])},${f(c2[1])} ${f(p2[0])},${f(p2[1])}`;
  }
  return d + 'Z';
}
