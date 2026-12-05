// Brands that sound like a given brand: close on every scale, not just on
// average. A brand qualifies when no scale is more than `maxStep` apart and the
// steps add up to no more than `maxTotal`. Closest first; ties go to the brand
// sharing more traits, then to name order. Nothing close enough means none.
export type VoicePoint = { id: string; name: string; dims: Record<string, number>; traits: string[] };

export function similarVoices(
  target: VoicePoint,
  all: VoicePoint[],
  { limit = 4, maxStep = 1, maxTotal = 2 } = {},
): { id: string; distance: number; same: number; shared: string[] }[] {
  const keys = Object.keys(target.dims);
  return all
    .filter((b) => b.id !== target.id)
    .map((b) => {
      const steps = keys.map((k) => Math.abs(b.dims[k] - target.dims[k]));
      return {
        id: b.id,
        name: b.name,
        max: Math.max(...steps),
        distance: steps.reduce((a, s) => a + s, 0),
        same: steps.filter((s) => s === 0).length,
        shared: b.traits.filter((t) => target.traits.includes(t)),
      };
    })
    .filter((b) => b.max <= maxStep && b.distance <= maxTotal)
    .sort((a, b) => a.distance - b.distance || b.shared.length - a.shared.length || a.name.localeCompare(b.name))
    .slice(0, limit)
    .map(({ id, distance, same, shared }) => ({ id, distance, same, shared }));
}
