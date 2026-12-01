import { afterEach, describe, expect, it, vi } from "vitest";
import {
  detectLang,
  getLang,
  LANG_KEY,
  resetLangForTests,
  setLang,
  subscribeLang,
  tr,
} from "./lang";

afterEach(() => {
  localStorage.clear();
  resetLangForTests();
});

describe("Walka o duszę — language", () => {
  it("detects Polish from any Polish language or region of the browser, English otherwise", () => {
    expect(detectLang(["pl-PL"])).toBe("pl");
    expect(detectLang(["en-US", "pl"])).toBe("pl");
    expect(detectLang(["en-PL"])).toBe("pl");
    expect(detectLang(["en-GB"])).toBe("en");
    expect(detectLang(["de-DE", "fr"])).toBe("en");
    expect(detectLang([])).toBe("en");
  });

  it("stores the detected language on the first visit, then the stored one wins", () => {
    resetLangForTests();
    expect(getLang()).toBe("pl"); // the test browser is set to pl-PL
    expect(localStorage.getItem(LANG_KEY)).toBe("pl");
    localStorage.setItem(LANG_KEY, "en");
    resetLangForTests();
    expect(getLang()).toBe("en");
  });

  it("switches at any moment, remembers the choice and tells the listeners", () => {
    const listener = vi.fn();
    const off = subscribeLang(listener);
    setLang("en");
    expect(tr("Dalej", "Next")).toBe("Next");
    expect(localStorage.getItem(LANG_KEY)).toBe("en");
    expect(listener).toHaveBeenCalledTimes(1);
    setLang("pl");
    expect(tr("Dalej", "Next")).toBe("Dalej");
    off();
  });
});
