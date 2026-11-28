/**
 * Rotation of the album card: spin on Y, a limited tilt on X, springing back to a face.
 * One turn (a drag + throw, or a key press) can turn the card at most a full circle (360°)
 * from the face it started on: the drag is clamped, the throw speed is capped and the face
 * the card settles on is chosen once, when the finger lets go — so a hard throw can't keep it
 * spinning.
 */
export interface Spin {
  ax: number;
  ay: number;
  vx: number;
  vy: number;
  /** The face (a multiple of 180°) the released card springs to. */
  ty: number;
  /** The face the current turn started from: `ay` stays within `base ± MAX_TURN`. */
  base: number;
}

export const MAX_TILT = 50;
/** The furthest one turn goes from its starting face. */
export const MAX_TURN = 360;
/** Fastest throw (°/s) — enough for a full turn, not for a whirl. */
export const MAX_SPEED = 900;
/** How far ahead (s) a throw carries when picking the face to land on. */
const COAST = 0.35;
const K = 70;
const DAMP = 13;

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

export const rest = (ay = 0): Spin => ({ ax: 0, ay, vx: 0, vy: 0, ty: ay, base: ay });

/** Keeps a dragged angle within the turn's full circle. */
export const clampTurn = (s: Spin, ay: number) => clamp(ay, s.base - MAX_TURN, s.base + MAX_TURN);

/** The finger lets go: cap the throw and pick the face it lands on (within the full circle). */
export function release(s: Spin): Spin {
  const vy = clamp(s.vy, -MAX_SPEED, MAX_SPEED);
  const ty = clampTurn(s, Math.round((s.ay + vy * COAST) / 180) * 180);
  return { ...s, vy, ty };
}

/** A key press: turn to the next face that way (still at most a full circle from the base). */
export function flip(s: Spin, dir: 1 | -1): Spin {
  const ty = clampTurn(s, s.ty + dir * 180);
  return { ...s, ty, vy: s.vy + dir * 200 };
}

/** One step (`dt` s) of the released card: it springs to its face (X back to 0). */
export function settle(s: Spin, dt: number): Spin {
  const vy = s.vy + (-K * (s.ay - s.ty) - DAMP * s.vy) * dt;
  const vx = s.vx + (-K * s.ax - DAMP * s.vx) * dt;
  const ay = clampTurn(s, s.ay + vy * dt);
  // touching the limit stops the overshoot there (no bounce past a full circle)
  return { ...s, ax: s.ax + vx * dt, ay, vx, vy: ay === s.ay + vy * dt ? vy : 0 };
}

/** Close enough to rest to stop animating. */
export const atRest = (s: Spin) =>
  Math.abs(s.ax) < 0.05 &&
  Math.abs(s.ay - s.ty) < 0.05 &&
  Math.abs(s.vx) < 0.5 &&
  Math.abs(s.vy) < 0.5;

export const clampTilt = (ax: number) => Math.max(-MAX_TILT, Math.min(MAX_TILT, ax));
