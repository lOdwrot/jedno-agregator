import { describe, expect, it } from "vitest";
import { newProfile } from "../collection/profile";
import {
  cleanSleeve,
  DEFAULT_SLEEVE,
  getSleeve,
  SLEEVE_CATEGORIES,
  SLEEVES,
  sleeveSrc,
} from "./catalog";
import { activeSleeve, buySleeve, canBuySleeve, ownsSleeve, wearSleeve } from "./shop";

const files = new Set(
  Object.keys(import.meta.glob("/public/soul/sleeves/*.webp")).map((f) =>
    f.replace(/^.*\//, "").replace(".webp", ""),
  ),
);

describe("sleeve catalog", () => {
  it("three basic sleeves (the default one free), the premium ones very expensive", () => {
    const basic = SLEEVES.filter((s) => s.category === "basic");
    expect(basic.map((s) => s.id)).toEqual([DEFAULT_SLEEVE, "karmazynowa", "szmaragdowa"]);
    expect(getSleeve(DEFAULT_SLEEVE).price).toBe(0);
    for (const s of SLEEVES.filter((x) => x.category !== "basic")) {
      expect(s.price, s.id).toBeGreaterThanOrEqual(8000);
      expect(s.art, s.id).toBe(true);
    }
    expect(SLEEVES.filter((s) => s.category === "jp2")).toHaveLength(3);
  });

  it("ids are unique, every category is used and every picture exists", () => {
    expect(new Set(SLEEVES.map((s) => s.id)).size).toBe(SLEEVES.length);
    for (const c of SLEEVE_CATEGORIES) expect(SLEEVES.some((s) => s.category === c.id)).toBe(true);
    for (const s of SLEEVES) {
      expect(Boolean(s.art), s.id).toBe(files.has(s.id));
      expect(Boolean(sleeveSrc(s))).toBe(Boolean(s.art));
    }
  });

  it("unknown ids fall back to the default (old saves, a rival's other version)", () => {
    expect(getSleeve("nope").id).toBe(DEFAULT_SLEEVE);
    expect(cleanSleeve(42)).toBe(DEFAULT_SLEEVE);
    expect(cleanSleeve("witraz")).toBe("witraz");
  });
});

describe("buying and wearing sleeves", () => {
  it("everyone owns and wears the default sleeve", () => {
    const p = newProfile();
    expect(activeSleeve(p)).toBe(DEFAULT_SLEEVE);
    expect(ownsSleeve(p, DEFAULT_SLEEVE)).toBe(true);
    expect(ownsSleeve(p, "witraz")).toBe(false);
  });

  it("buying pays the price and puts the sleeve on", () => {
    const p = { ...newProfile(), talents: 12500 };
    const q = buySleeve(p, "totus-tuus");
    expect(q.talents).toBe(500);
    expect(q.sleeves).toEqual(["totus-tuus"]);
    expect(activeSleeve(q)).toBe("totus-tuus");
    expect(buySleeve(q, "totus-tuus")).toBe(q);
    expect(activeSleeve(wearSleeve(q, DEFAULT_SLEEVE))).toBe(DEFAULT_SLEEVE);
  });

  it("can't buy without enough talents nor wear what isn't owned", () => {
    const p = { ...newProfile(), talents: 999 };
    expect(canBuySleeve(p, "karmazynowa")).toBe(false);
    expect(buySleeve(p, "karmazynowa")).toBe(p);
    expect(wearSleeve(p, "witraz")).toBe(p);
    expect(activeSleeve({ ...p, sleeve: "witraz" })).toBe(DEFAULT_SLEEVE);
  });
});
