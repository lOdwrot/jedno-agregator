import { describe, expect, it } from "vitest";
import { MAX_TURN, atRest, flip, release, rest, settle, type Spin } from "./spring";

/** Lets the card settle; returns where it ended and the furthest it went from its base. */
const run = (s: Spin) => {
  let far = 0;
  for (let i = 0; i < 900 && !atRest(s); i++) {
    s = settle(s, 1 / 60);
    far = Math.max(far, Math.abs(s.ay - s.base));
  }
  return { s, far };
};

describe("album card spring", () => {
  it("a small turn springs back to the front", () => {
    const { s } = run(release({ ...rest(), ax: 20, ay: 40 }));
    expect(s.ay).toBeCloseTo(0, 0);
    expect(s.ax).toBeCloseTo(0, 0);
    expect(atRest(s)).toBe(true);
  });

  it("a throw past the edge lands on the back", () => {
    expect(run(release({ ...rest(), ay: 120, vy: 300 })).s.ay).toBeCloseTo(180, 0);
  });

  it("even the hardest throw turns the card at most a full circle and stops", () => {
    for (const vy of [5000, -5000, 100000]) {
      const { s, far } = run(release({ ...rest(), ay: Math.sign(vy) * 200, vy }));
      expect(far).toBeLessThanOrEqual(MAX_TURN);
      expect(Math.abs(s.ay)).toBe(MAX_TURN);
      expect(atRest(s)).toBe(true);
    }
  });

  it("the next turn starts from the face it landed on", () => {
    const first = run(release({ ...rest(), ay: 300, vy: 5000 })).s;
    const second = run(release({ ...first, base: first.ty, ay: first.ay + 200, vy: 5000 }));
    expect(second.s.ay).toBe(720);
  });

  it("key presses flip face by face, quick presses add up to a full circle at most", () => {
    expect(run(flip(rest(), 1)).s.ay).toBeCloseTo(180, 0);
    let s = rest();
    for (let i = 0; i < 4; i++) s = flip(s, 1);
    const { s: end, far } = run(s);
    expect(end.ay).toBeCloseTo(MAX_TURN, 0);
    expect(far).toBeLessThanOrEqual(MAX_TURN);
    expect(run(flip(end, -1)).s.ay).toBeCloseTo(180, 0);
  });
});
