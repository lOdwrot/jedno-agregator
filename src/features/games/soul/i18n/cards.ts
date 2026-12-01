import type { AbilityDef, AttackDef, CardDef } from "../data/types";
import { CARDS_EN_DEMONS } from "./cardsEnDemons";
import { CARDS_EN_PARISH } from "./cardsEnParish";
import { getLang } from "./lang";

/** English wording of one card: name, subtitle, flavour, rules text, attacks [name, text?],
 *  ability [name, text], lesson [tempts, defend]. Ids, numbers and effects never change. */
export interface CardEn {
  n: string;
  s?: string;
  f: string;
  t?: string;
  a?: readonly (readonly [string] | readonly [string, string])[];
  ab?: readonly [string, string];
  l?: readonly [string, string];
}

export const CARDS_EN: Readonly<Record<string, CardEn>> = {
  ...CARDS_EN_PARISH,
  ...CARDS_EN_DEMONS,
};

const cache = new Map<string, CardDef>();

function translate(c: CardDef, t: CardEn): CardDef {
  const out = { ...c, name: t.n, flavor: t.f } as CardDef & Record<string, unknown>;
  if (t.s && "subtitle" in c) out.subtitle = t.s;
  if (t.t && "text" in c) out.text = t.t;
  if (t.l && "lesson" in c && c.lesson) out.lesson = { tempts: t.l[0], defend: t.l[1] };
  if (c.kind === "character") {
    const ch = out as CardDef & { attacks: AttackDef[]; ability?: AbilityDef };
    ch.attacks = c.attacks.map((a, i) => {
      const e = t.a?.[i];
      if (!e) return a;
      return { ...a, name: e[0], ...(a.text && e[1] ? { text: e[1] } : {}) };
    });
    if (c.ability && t.ab) ch.ability = { ...c.ability, name: t.ab[0], text: t.ab[1] };
  }
  return out;
}

/** The card in the current language (the same object every time for one language). */
export function localizeCard<T extends CardDef>(c: T): T {
  if (getLang() !== "en") return c;
  const t = CARDS_EN[c.id];
  if (!t) return c;
  let l = cache.get(c.id);
  if (!l) {
    l = translate(c, t);
    cache.set(c.id, l);
  }
  return l as T;
}
