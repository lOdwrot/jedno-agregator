import { describe, expect, it } from "vitest";
import { createRng } from "../../useGameLoop";
import { PACKS, rollPack } from "../collection/packs";
import { deckList, newProfile, parseKey } from "../collection/profile";
import { CAMINO_IDS, JAMES, PILGRIM } from "../data/camino";
import { COLLECTIBLE, getCard, isSaint } from "../data/cards";
import { OPPONENTS } from "../data/opponents";
import type { CharacterDef } from "../data/types";
import { dispatch } from "./actions";
import { aiAction } from "./ai";
import { previewDamage, retreatCost } from "./combat";
import { maxHp, toInPlay, type DeckList, type Game } from "./state";
import { startedGame } from "./testGame";

const ai: DeckList = Object.entries(OPPONENTS[0]!.deck).flatMap(([cardId, n]) =>
  Array.from({ length: n }, () => ({ cardId, finish: "plain" as const })),
);

function myTurn(): Game {
  let g = startedGame(deckList(newProfile()), ai, 1);
  g = dispatch(g, aiAction(g, "me")!);
  const next = structuredClone(g);
  next.turn = "me";
  next.phase = "main";
  next.flags = { energy: false, supporter: false, retreated: false };
  next.players.me.bench = [];
  next.players.ai.bench = [];
  next.players.ai.active = toInPlay({ uid: next.nextUid++, cardId: "scroll", finish: "plain" }, 0);
  next.place = null;
  return next;
}
const card = (g: Game, cardId: string) =>
  toInPlay({ uid: g.nextUid++, cardId, finish: "plain" }, 0);
const attack = (id: string, i: number) => (getCard(id) as CharacterDef).attacks[i]!;

describe("Camino de Santiago set", () => {
  it("all six cards are collectible, St. James is a saint", () => {
    for (const id of CAMINO_IDS)
      expect(
        COLLECTIBLE.some((c) => c.id === id),
        id,
      ).toBe(true);
    expect(isSaint(getCard(JAMES))).toBe(true);
  });

  it("St. James hits 30 harder for every pilgrim in play", () => {
    const g = myTurn();
    g.players.me.active = card(g, JAMES);
    const base = previewDamage(g, "me", attack(JAMES, 1));
    g.players.me.bench = [card(g, PILGRIM), card(g, PILGRIM)];
    expect(previewDamage(g, "me", attack(JAMES, 1))).toBe(base + 60);
    g.players.me.bench.push(card(g, "ministrant"));
    expect(previewDamage(g, "me", attack(JAMES, 1))).toBe(base + 60);
  });

  it("pilgrims grow stronger together and with St. James (counted once)", () => {
    const g = myTurn();
    g.players.me.active = card(g, PILGRIM);
    const buen = previewDamage(g, "me", attack(PILGRIM, 0));
    const stage = previewDamage(g, "me", attack(PILGRIM, 1));
    g.players.me.bench = [card(g, PILGRIM), card(g, JAMES), card(g, JAMES)];
    expect(previewDamage(g, "me", attack(PILGRIM, 0))).toBe(buen + 10);
    expect(previewDamage(g, "me", attack(PILGRIM, 1))).toBe(stage + 30);
  });

  it("St. James gives every pilgrim +30 max HP, even from the bench (no stacking)", () => {
    const g = myTurn();
    const p = card(g, PILGRIM);
    g.players.me.active = p;
    expect(maxHp(g, p)).toBe(70);
    g.players.me.bench = [card(g, JAMES), card(g, JAMES)];
    expect(maxHp(g, p)).toBe(100);
  });

  it("Camino de Santiago: +20 damage and free retreat for pilgrims and St. James only", () => {
    const g = myTurn();
    g.players.me.active = card(g, PILGRIM);
    const before = previewDamage(g, "me", attack(PILGRIM, 1));
    g.place = { cardId: "camino", owner: "ai" };
    expect(previewDamage(g, "me", attack(PILGRIM, 1))).toBe(before + 20);
    expect(retreatCost(g, "me", g.players.me.active)).toBe(0);
    const other = card(g, "wikariusz");
    expect(retreatCost(g, "me", other)).toBe((getCard("wikariusz") as CharacterDef).retreat);
  });

  it("the cathedral gives +30 max HP and heals 20 at the end of the owner's turn", () => {
    const g = myTurn();
    const j = card(g, JAMES);
    j.damage = 50;
    g.players.me.active = j;
    g.place = { cardId: "compostela", owner: "me" };
    expect(maxHp(g, j)).toBe(160);
    const after = dispatch(g, { type: "endTurn" });
    expect(after.players.me.active!.damage).toBe(30);
  });

  it("Botafumeiro heals more with every pilgrim and clears the active's statuses", () => {
    const g = myTurn();
    const a = card(g, JAMES);
    a.damage = 100;
    a.statuses = ["poisoned"];
    const b = card(g, PILGRIM);
    b.damage = 60;
    g.players.me.active = a;
    g.players.me.bench = [b, card(g, PILGRIM)];
    const uid = g.nextUid++;
    g.players.me.hand.push({ uid, cardId: "botafumeiro", finish: "plain" });
    const after = dispatch(g, { type: "support", uid });
    // 20 + 10 × (St. James + 2 pilgrims)
    expect(after.players.me.active!.damage).toBe(50);
    expect(after.players.me.active!.statuses).toEqual([]);
    expect(after.players.me.bench[0]!.damage).toBe(10);
  });

  it("Albergue benches up to 2 pilgrims from the deck and draws one card per pilgrim", () => {
    const g = myTurn();
    g.players.me.active = card(g, PILGRIM);
    g.players.me.deck.push(
      ...[0, 1, 2].map(() => ({ uid: g.nextUid++, cardId: PILGRIM, finish: "plain" as const })),
    );
    const uid = g.nextUid++;
    g.players.me.hand.push({ uid, cardId: "albergue", finish: "plain" });
    const hand = g.players.me.hand.length - 1;
    const after = dispatch(g, { type: "support", uid });
    expect(after.players.me.bench.map((c) => c.cardId)).toEqual([PILGRIM, PILGRIM]);
    expect(after.players.me.hand.length).toBe(hand + 3);
    expect(after.flags.supporter).toBe(true);
  });

  it("the Szlak Jakubowy pack always opens with a pilgrim; its legends are St. James or the cathedral", () => {
    const pack = PACKS.find((p) => p.id === "camino")!;
    const rnd = createRng(9);
    let legends = 0;
    const n = 3000;
    for (let i = 0; i < n; i++) {
      const cards = rollPack(pack, rnd).map((k) => parseKey(k).cardId);
      expect(cards[0]).toBe(PILGRIM);
      const last = getCard(cards[4]!);
      if (last.rarity === "legendary") {
        legends++;
        expect(CAMINO_IDS.has(last.id), last.id).toBe(true);
      }
    }
    expect(legends / n).toBeGreaterThan(0.31);
    expect(legends / n).toBeLessThan(0.39);
  });
});
