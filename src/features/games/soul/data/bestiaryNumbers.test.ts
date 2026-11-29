import { describe, expect, it } from "vitest";
import { BESTIARY_CARDS } from "../collection/bestiary";
import { BESTIARY_ORDER, bestiaryNumber, formatBestiaryNumber } from "./bestiaryNumbers";

describe("bestiary numbers", () => {
  it("lists every bestiary card exactly once", () => {
    expect(new Set(BESTIARY_ORDER).size).toBe(BESTIARY_ORDER.length);
    expect([...BESTIARY_ORDER].sort()).toEqual(BESTIARY_CARDS.map((c) => c.id).sort());
  });

  it("numbers stay put and parish cards have none", () => {
    expect(bestiaryNumber("drzemka")).toBe(1);
    expect(formatBestiaryNumber(7)).toBe("B007");
    expect(bestiaryNumber("ministrant")).toBeNull();
  });
});
