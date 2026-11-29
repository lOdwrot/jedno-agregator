import { describe, expect, it } from "vitest";
import { around } from "./swapNav";

describe("around", () => {
  it("lists the nearest neighbours first, both ways, wrapping", () => {
    expect(around(["a", "b", "c", "d", "e", "f", "g", "h"], 0)).toEqual([
      "b",
      "h",
      "c",
      "g",
      "d",
      "f",
    ]);
  });
  it("never repeats or returns the current item in short lists", () => {
    expect(around(["a", "b", "c"], 1)).toEqual(["c", "a"]);
    expect(around(["a"], 0)).toEqual([]);
  });
});
