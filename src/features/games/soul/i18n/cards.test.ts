import { afterEach, describe, expect, it } from "vitest";
import { ALL_CARDS, baseCard, getCard, isBlessed, isSaint } from "../data/cards";
import { ALL_OPPONENTS } from "../data/opponents";
import { PACKS } from "../collection/packs";
import { RANKS } from "../rank/ranks";
import { SLEEVES } from "../sleeves/catalog";
import { POPE_STORIES, popeStory } from "../popes/stories";
import { TALES, taleOf } from "../tales/stories";
import { TUTORIAL_STEPS } from "../tutorial/steps";
import { CARDS_EN } from "./cards";
import { resetLangForTests, setLang } from "./lang";

const POLISH = /[ąćęłńóśźżĄĆĘŁŃÓŚŹŻ]/;
// proper names keep their letters: Gdańsk, Popiełuszko, Jasna Góra, Kraków…
const NAMES =
  /Gdańsk|Popiełuszko|Bronisław|Wojtyła|Kotyłło|Jasna Góra|Kraków|Gościkow|Niepokalanów|Paradyż|Motława|Kwidzyn|Matemblewo|Świę|Wejherow|Franciszek Gajowniczek/g;
const polish = (s: string) => POLISH.test(s.replace(NAMES, ""));

afterEach(() => resetLangForTests("pl"));

describe("English texts of Walka o duszę", () => {
  it("every card has an English name, flavour, rules text, attacks and ability", () => {
    for (const c of ALL_CARDS) {
      const t = CARDS_EN[c.id];
      expect(t, c.id).toBeDefined();
      if (c.kind === "character") {
        expect(t!.a?.length ?? 0, c.id).toBe(c.attacks.length);
        c.attacks.forEach((a, i) => expect(!!a.text, `${c.id} attack ${i}`).toBe(!!t!.a![i]![1]));
        expect(!!t!.ab, c.id).toBe(!!c.ability);
      } else expect(!!t!.t, c.id).toBe(!!c.text);
      expect(!!t!.l, c.id).toBe("lesson" in c && !!c.lesson);
      if ("subtitle" in c) expect(!!t!.s, c.id).toBe(!!c.subtitle);
    }
  });

  it("getCard follows the language, the rules keep reading the Polish original", () => {
    setLang("en");
    expect(getCard("ministrant").name).toBe("Altar Server");
    expect(getCard("ministrant")).toBe(getCard("ministrant")); // stable object per language
    expect(baseCard("ministrant").name).toBe("Ministrant");
    expect(isBlessed(getCard("popieluszko"))).toBe(true);
    expect(isSaint(getCard("wojciech"))).toBe(true);
    for (const c of ALL_CARDS) {
      const e = getCard(c.id);
      const texts = [e.name, e.flavor, "text" in e ? e.text : ""];
      if (e.kind === "character")
        texts.push(...e.attacks.flatMap((a) => [a.name, a.text ?? ""]), e.ability?.text ?? "");
      if ("lesson" in e && e.lesson) texts.push(e.lesson.tempts, e.lesson.defend);
      for (const s of texts) expect(polish(s), `${c.id}: ${s}`).toBe(false);
    }
    setLang("pl");
    expect(getCard("ministrant").name).toBe("Ministrant");
  });

  it("opponents, packs, ranks, sleeves, tutorial, tales and pope stories have English texts", () => {
    setLang("en");
    const texts: string[] = [
      ...ALL_OPPONENTS.flatMap((o) => [o.name, o.moral, o.letter.greeting, ...o.letter.body]),
      ...PACKS.flatMap((p) => [p.name, p.subtitle, p.sticker]),
      ...RANKS.flatMap((r) => [r.name, r.patron.name, r.patron.motto, ...r.patron.bio]),
      ...SLEEVES.flatMap((s) => [s.name, s.description]),
      ...TUTORIAL_STEPS.flatMap((s) => [
        s.title,
        typeof s.text === "string" ? s.text : "",
        s.todo ?? "",
      ]),
      ...TALES.flatMap((t) => {
        const e = taleOf(t.id)!;
        return [
          e.title,
          ...e.pages.map((p) => p.text),
          ...e.quiz.flatMap((q) => [q.q, ...q.options]),
        ];
      }),
      ...POPE_STORIES.flatMap((s) => {
        const e = popeStory(s.id)!;
        return [e.hook, e.today, e.born, ...e.facts.flatMap((f) => [f.title, f.text])];
      }),
    ];
    for (const s of texts) expect(polish(s), s).toBe(false);
  });
});
