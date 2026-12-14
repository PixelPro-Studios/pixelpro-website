"use client";

import { computeInsights, type Insights } from "@/components/pixelplay/lib/builder/insights";
import { usePlayStore } from "@/components/pixelplay/lib/store";

let cache: { key: unknown[]; value: { insights: Insights } } | null = null;

/**
 * Tips + sound map for the current layout. Several panels read this at
 * once, so it's memoised on the store's own (immutable) references rather than
 * recomputed per component.
 */
export function useInsights(): { insights: Insights } {
  const grid = usePlayStore((s) => s.grid);
  const placements = usePlayStore((s) => s.placements);
  const config = usePlayStore((s) => s.config);
  const key = [grid, placements, config];
  if (!cache || cache.key.some((k, i) => k !== key[i])) {
    cache = { key, value: { insights: computeInsights(grid, placements, config) } };
  }
  return cache.value;
}
