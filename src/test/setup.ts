import "@testing-library/jest-dom/vitest";

// jsdom lacks these browser APIs used by effects (Reveal, SplitText, media queries).
class IO {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
  root = null;
  rootMargin = "";
  thresholds = [];
}
globalThis.IntersectionObserver ??= IO as unknown as typeof IntersectionObserver;
window.matchMedia ??= ((query: string) => ({
  matches: false,
  media: query,
  onchange: null,
  addEventListener() {},
  removeEventListener() {},
  addListener() {},
  removeListener() {},
  dispatchEvent: () => false,
})) as unknown as typeof window.matchMedia;

// "Walka o duszę" picks its language from the browser: tests read the Polish texts.
Object.defineProperty(window.navigator, "language", { value: "pl-PL", configurable: true });
Object.defineProperty(window.navigator, "languages", {
  value: ["pl-PL", "pl"],
  configurable: true,
});
