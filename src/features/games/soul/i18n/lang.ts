import { useSyncExternalStore } from "react";

/**
 * Language of "Walka o duszę": Polish or English. The first visit picks it from the browser's
 * languages/region (any Polish one → "pl", everything else → "en") and stores it; from then on
 * the stored choice wins and the switch (`LangSwitch`) can change it at any moment, mid-duel too.
 */
export type Lang = "pl" | "en";

export const LANG_KEY = "soul-lang";

/** Polish when any browser language is Polish or set for Poland (e.g. "pl", "pl-PL", "en-PL"). */
export function detectLang(
  langs: readonly string[] = typeof navigator === "undefined"
    ? []
    : navigator.languages?.length
      ? navigator.languages
      : [navigator.language],
): Lang {
  return langs.some((l) => /^pl(-|$)|-pl$/i.test(l ?? "")) ? "pl" : "en";
}

function load(): Lang {
  try {
    const v = localStorage.getItem(LANG_KEY);
    if (v === "pl" || v === "en") return v;
  } catch {
    // storage blocked: detect every time
  }
  const lang = detectLang();
  save(lang);
  return lang;
}

function save(lang: Lang) {
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch {
    // storage blocked: the choice lasts until the page is closed
  }
}

let current: Lang | null = null;
const listeners = new Set<() => void>();

export function getLang(): Lang {
  return (current ??= load());
}

export function setLang(lang: Lang) {
  if (lang === getLang()) return;
  current = lang;
  save(lang);
  listeners.forEach((l) => l());
}

export function subscribeLang(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** The current language; re-renders the component when it changes. */
export function useLang(): Lang {
  return useSyncExternalStore(subscribeLang, getLang, getLang);
}

/** Picks the text of the current language: `tr("Dalej", "Next")`. */
export const tr = (pl: string, en: string): string => (getLang() === "en" ? en : pl);

/** Tests: start from a known language without touching the stored one. */
export function resetLangForTests(lang: Lang | null = null) {
  current = lang;
  listeners.forEach((l) => l());
}

/**
 * Adds text fields that follow the language (getters) to a constant object:
 * `bi({ icon: "🎒" }, { label: ["Przedmiot", "Item"] })` — `label` is read anew on every access.
 */
export function bi<T extends object, K extends string>(
  base: T,
  texts: Record<K, readonly [pl: string, en: string]>,
): T & Record<K, string> {
  const o = { ...base } as T & Record<K, string>;
  for (const [k, [pl, en]] of Object.entries<readonly [string, string]>(texts))
    Object.defineProperty(o, k, { get: () => tr(pl, en), enumerable: true, configurable: true });
  return o;
}

/**
 * Turns fields of an existing (Polish) object into getters that return `en[k]` in English:
 * `overlay(pack, { name: "Community" })`. Copies made with `{ ...o }` keep the current language.
 */
export function overlay<T extends object>(o: T, en: { [K in keyof T]?: T[K] }): T {
  for (const k of Object.keys(en) as (keyof T)[]) {
    const pl = o[k];
    const e = en[k] as T[keyof T];
    Object.defineProperty(o, k, {
      get: () => (getLang() === "en" ? e : pl),
      enumerable: true,
      configurable: true,
    });
  }
  return o;
}
