import { useCallback, useRef, useState } from "react";

/** 1 = to the next card (the old one is flung left), -1 = to the previous one. */
export type SwapDir = 1 | -1;

export interface Swap {
  dir: SwapDir;
  /**
   * Flipping fast (swaps closer than `QUICK_MS`): the old card vanishes at once instead of
   * being thrown and the new one just fades in. Several cards turning in 3D at the same time
   * (each a big composited layer with its own canvas) made Android Chrome flash the screen.
   */
  quick: boolean;
}

export const QUICK_MS = 480;
/** How many cards each way get their pictures loaded ahead (quick flipping outruns ±1). */
const AHEAD = 3;

/** The last swap and a `turn(dir)` to make the next one (timed in the click handler). */
export function useSwap(): [Swap, (dir: SwapDir) => void] {
  const [swap, setSwap] = useState<Swap>({ dir: 1, quick: false });
  const last = useRef(-Infinity);
  const turn = useCallback((dir: SwapDir) => {
    const now = performance.now();
    setSwap({ dir, quick: now - last.current < QUICK_MS });
    last.current = now;
  }, []);
  return [swap, turn];
}

/** Up to `AHEAD` items each way around `at` (nearest first), wrapping, never `list[at]`. */
export function around<T>(list: readonly T[], at: number): T[] {
  const out: T[] = [];
  const n = list.length;
  for (let i = 1; i <= AHEAD; i++)
    for (const d of [1, -1]) {
      const item = list[(((at + d * i) % n) + n) % n];
      if (item !== undefined && item !== list[at] && !out.includes(item)) out.push(item);
    }
  return out;
}
