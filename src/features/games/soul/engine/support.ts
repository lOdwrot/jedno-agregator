/** Trainer-like cards: items, supporters (one per turn) and places (one on the table). */
import { BENCH_SIZE, ENERGY_ID, getCard, isBasic, isCharacter, isPopeCard } from "../data/cards";
import type { SupportDef } from "../data/types";
import { addStatus, discardEnergy, healAll, placeRule } from "./combat";
import { recoverPick } from "./aiSearch";
import { emit } from "./events";
import {
  alliesInPlay,
  charDef,
  choicePending,
  coin,
  draw,
  findInPlay,
  inPlay,
  log,
  nameOf,
  say,
  other,
  rand,
  shuffle,
  toInPlay,
  type CardInst,
  type Game,
  type InPlay,
  type PlayerId,
  type PlayerState,
} from "./state";
import { tr } from "../i18n/lang";

export type TargetKind = "own" | "ownBench" | "oppBench" | "oppAny" | null;

export function targetKind(def: SupportDef): TargetKind {
  const e = def.effect;
  if ((e.k === "heal" && e.target === "own") || e.k === "energyFromDeck" || e.k === "kindle")
    return "own";
  if (e.k === "switch") return "ownBench";
  if (e.k === "gust") return "oppBench";
  if (e.k === "discardOppEnergy" && e.any) return "oppAny";
  return null;
}

/** Characters that may be chosen as the card's target. */
export function supportTargets(g: Game, pid: PlayerId, def: SupportDef): InPlay[] {
  const me = g.players[pid];
  switch (targetKind(def)) {
    case "own":
      return def.effect.k === "heal" ? inPlay(me).filter((c) => c.damage > 0) : inPlay(me);
    case "ownBench":
      return me.bench;
    case "oppBench":
      return g.players[other(pid)].bench;
    case "oppAny":
      return inPlay(g.players[other(pid)]).filter((c) => c.energy > 0);
    default:
      return [];
  }
}

/** Popes in hand that "Przyspieszony Sobór Watykański" could put on the bench. */
export function councilPicks(g: Game, pid: PlayerId): CardInst[] {
  const me = g.players[pid];
  if (me.bench.length >= BENCH_SIZE || !me.hand.some((c) => c.cardId === ENERGY_ID[me.side]))
    return [];
  return me.hand.filter((c) => isPopeCard(getCard(c.cardId)));
}

export interface SkipPair {
  /** Stage 2 card in the hand. */
  card: CardInst;
  /** Basic in play it can be put on. */
  target: InPlay;
}

/** "Droga do Damaszku": stage 2 cards in hand + the basics in play they could go on (same timing
 *  rules as an ordinary evolution — not in the first turns, not on a character played this turn). */
export function skipEvolvePairs(g: Game, pid: PlayerId): SkipPair[] {
  if (g.turnNo < 3) return [];
  const me = g.players[pid];
  const out: SkipPair[] = [];
  for (const card of me.hand) {
    const d = getCard(card.cardId);
    const mid = isCharacter(d) && d.evolvesFrom ? getCard(d.evolvesFrom) : undefined;
    const base = mid && isCharacter(mid) ? mid.evolvesFrom : undefined;
    if (!base) continue;
    for (const target of inPlay(me))
      if (target.cardId === base && target.playedTurn < g.turnNo) out.push({ card, target });
  }
  return out;
}

const deckEnergy = (g: Game, pid: PlayerId) =>
  g.players[pid].deck.filter((c) => c.cardId === ENERGY_ID[g.players[pid].side]).length;

const discardEnergyCount = (g: Game, pid: PlayerId) =>
  g.players[pid].discard.filter((c) => c.cardId === ENERGY_ID[g.players[pid].side]).length;

/** Moves up to n energy cards (the latest discarded first) out of the discard pile. */
function takeDiscardEnergy(g: Game, pid: PlayerId, n: number): CardInst[] {
  const p = g.players[pid];
  const taken = p.discard.filter((c) => c.cardId === ENERGY_ID[p.side]).slice(-n);
  p.discard = p.discard.filter((c) => !taken.includes(c));
  return taken;
}

/** The active character (of either player) whose ability forbids playing cards of this kind. */
export function lockedBy(g: Game, kind: SupportDef["kind"]): InPlay | null {
  if (placeRule(g, "noAbilities")) return null;
  for (const pid of ["me", "ai"] as const) {
    const a = g.players[pid].active;
    const e = a && charDef(a).ability?.effect;
    if (e?.k === "lock" && e.kind === kind) return a;
  }
  return null;
}

/** Whether the card would do anything right now (and is allowed this turn). */
export function canPlaySupport(g: Game, pid: PlayerId, card: CardInst): boolean {
  const def = getCard(card.cardId);
  if (def.kind !== "item" && def.kind !== "supporter" && def.kind !== "place") return false;
  if (def.kind === "supporter" && g.flags.supporter) return false;
  if (def.kind === "item" && placeRule(g, "noItems")) return false;
  if (choicePending(g) || lockedBy(g, def.kind)) return false;
  const me = g.players[pid];
  const foe = g.players[other(pid)];
  const a = me.active;
  const e = def.effect;
  if (targetKind(def) && !supportTargets(g, pid, def).length) return false;
  switch (e.k) {
    case "heal":
      return e.target === "active" ? !!a && a.damage > 0 : inPlay(me).some((c) => c.damage > 0);
    case "draw":
      return me.deck.length > 0;
    case "refresh":
      return me.deck.length + me.hand.length > 1;
    case "searchCharacter":
      return me.deck.some((c) => isCharacter(getCard(c.cardId)));
    case "drawUntil":
      return me.deck.length > 0 && me.hand.length - 1 < e.n;
    case "benchBasic":
      return me.bench.length < BENCH_SIZE && me.deck.some((c) => isBasic(getCard(c.cardId)));
    case "energyToHand":
      return deckEnergy(g, pid) > 0;
    case "research":
      return me.deck.length > 0;
    case "iono":
      return me.deck.length + me.hand.length > 1;
    case "cleanse":
    case "fullHeal":
      return !!a && (a.damage > 0 || a.statuses.length > 0);
    case "censer":
      return inPlay(me).some((c) => c.damage > 0) || (a?.statuses.length ?? 0) > 0;
    case "gather":
      return me.deck.length > 0;
    case "shield":
      return !!a;
    case "discardOppEnergy":
      if (e.tailsHeal && inPlay(me).some((c) => c.damage > 0)) return true;
      return e.any ? true : (foe.active?.energy ?? 0) > 0;
    case "peek":
      return me.deck.length > 0;
    case "recoverCharacter":
      return me.discard.some((c) => isCharacter(getCard(c.cardId)));
    case "recycle":
      return me.discard.length > 0;
    case "search":
      return me.hand.length - 1 >= e.discard && me.deck.some((c) => isCharacter(getCard(c.cardId)));
    case "oppStatus":
      return !!foe.active && !foe.active.statuses.includes(e.s);
    case "disrupt":
      return foe.hand.length > 0 || me.deck.length > 0;
    case "energyFromDeck":
      return deckEnergy(g, pid) > 0;
    case "kindle":
    case "energyFromDiscard":
      return discardEnergyCount(g, pid) > 0;
    case "council":
      return councilPicks(g, pid).length > 0;
    case "skipEvolve":
      return skipEvolvePairs(g, pid).length > 0;
    case "place":
      return g.place?.cardId !== def.id;
    default:
      return true;
  }
}

export function playSupport(
  g: Game,
  pid: PlayerId,
  card: CardInst,
  targetUid?: number,
  withUid?: number,
): boolean {
  if (!canPlaySupport(g, pid, card)) return false;
  const def = getCard(card.cardId) as SupportDef;
  const me = g.players[pid];
  const foe = g.players[other(pid)];
  const kind = targetKind(def);
  const target =
    kind === "oppBench" || kind === "oppAny"
      ? findInPlay(foe, targetUid ?? -1)
      : kind
        ? findInPlay(me, targetUid ?? -1)
        : undefined;
  if (kind && (!target || !supportTargets(g, pid, def).includes(target))) return false;
  const pope =
    def.effect.k === "council" ? councilPicks(g, pid).find((c) => c.uid === targetUid) : undefined;
  if (def.effect.k === "council" && !pope) return false;
  const skip =
    def.effect.k === "skipEvolve"
      ? skipEvolvePairs(g, pid).find((x) => x.target.uid === targetUid && x.card.uid === withUid)
      : undefined;
  if (def.effect.k === "skipEvolve" && !skip) return false;

  me.hand = me.hand.filter((c) => c.uid !== card.uid);
  if (def.kind === "supporter") g.flags.supporter = true;
  say(
    g,
    pid,
    tr(`Zagrywasz: ${def.emoji} ${def.name}.`, `You play ${def.emoji} ${def.name}.`),
    tr(`Pomioty zagrywają: ${def.emoji} ${def.name}.`, `The fiends play ${def.emoji} ${def.name}.`),
    (n) => tr(`${n} zagrywa: ${def.emoji} ${def.name}.`, `${n} plays ${def.emoji} ${def.name}.`),
  );
  if (def.kind !== "place") {
    me.discard.push(card);
    emit(g, { t: "support", pid, cardId: def.id, uid: card.uid });
  }
  const e = def.effect;
  const a = me.active;
  switch (e.k) {
    case "heal":
      healAll(g, e.target === "all" ? inPlay(me) : e.target === "active" ? [a!] : [target!], e.n);
      break;
    case "draw":
      draw(g, pid, e.n);
      break;
    case "refresh":
      me.deck.push(...me.hand.splice(0));
      shuffle(g, me.deck);
      emit(g, { t: "shuffle", pid });
      draw(g, pid, e.n);
      break;
    case "searchCharacter": {
      const pool = me.deck.filter((c) => isCharacter(getCard(c.cardId)));
      const pick = pool[Math.floor(rand(g) * pool.length)]!;
      me.deck = me.deck.filter((c) => c !== pick);
      me.hand.push(pick);
      shuffle(g, me.deck);
      emit(g, { t: "draw", pid, n: 1 });
      say(
        g,
        pid,
        tr(`Do ręki trafia: ${nameOf(pick)}.`, `${nameOf(pick)} goes into your hand.`),
        tr("Pomioty biorą postać z talii.", "The fiends take a character from their deck."),
        (n) => tr(`${n} bierze postać z talii.`, `${n} takes a character from their deck.`),
      );
      break;
    }
    case "drawUntil":
      draw(g, pid, e.n - me.hand.length);
      break;
    case "benchBasic": {
      const pool = me.deck.filter((c) => isBasic(getCard(c.cardId)));
      const pick = pool[Math.floor(rand(g) * pool.length)]!;
      me.deck = me.deck.filter((c) => c !== pick);
      me.bench.push(toInPlay(pick, g.turnNo));
      shuffle(g, me.deck);
      log(g, tr(`Na ławkę wchodzi: ${nameOf(pick)}.`, `${nameOf(pick)} joins the bench.`));
      emit(g, { t: "bench", pid, uid: pick.uid });
      break;
    }
    case "energyToHand": {
      let k = 0;
      me.deck = me.deck.filter((c) => {
        if (k < e.n && c.cardId === ENERGY_ID[me.side]) {
          k++;
          me.hand.push(c);
          return false;
        }
        return true;
      });
      shuffle(g, me.deck);
      emit(g, { t: "draw", pid, n: k });
      break;
    }
    case "research":
      me.discard.push(...me.hand.splice(0));
      emit(g, { t: "shuffle", pid });
      draw(g, pid, e.n);
      break;
    case "iono":
      for (const who of [pid, other(pid)]) {
        const pl = g.players[who];
        shuffle(g, pl.hand);
        pl.deck.push(...pl.hand.splice(0));
        emit(g, { t: "shuffle", pid: who });
        draw(g, who, Math.max(1, pl.prizes.length));
      }
      log(
        g,
        tr(
          "Obaj gracze oddają rękę pod spód talii i dobierają karty.",
          "Both players put their hand on the bottom of the deck and draw cards.",
        ),
      );
      break;
    case "cleanse":
      a!.statuses = [];
      emit(g, { t: "cleanse", uids: [a!.uid] });
      healAll(g, [a!], e.heal);
      break;
    case "censer": {
      const n = e.n + e.per * alliesInPlay(g, pid, e.ids);
      if (a?.statuses.length) {
        a.statuses = [];
        emit(g, { t: "cleanse", uids: [a.uid] });
      }
      healAll(g, inPlay(me), n);
      log(
        g,
        tr(`Każda postać odzyskuje do ${n} wytrwałości.`, `Every character heals up to ${n}.`),
      );
      break;
    }
    case "gather": {
      const room = Math.min(e.n, BENCH_SIZE - me.bench.length);
      const picks = me.deck.filter((c) => e.ids.includes(c.cardId)).slice(0, Math.max(0, room));
      me.deck = me.deck.filter((c) => !picks.includes(c));
      for (const pick of picks) {
        me.bench.push(toInPlay(pick, g.turnNo));
        log(g, tr(`Na ławkę wchodzi: ${nameOf(pick)}.`, `${nameOf(pick)} joins the bench.`));
        emit(g, { t: "bench", pid, uid: pick.uid });
      }
      if (picks.length) {
        shuffle(g, me.deck);
        emit(g, { t: "shuffle", pid });
      }
      draw(g, pid, alliesInPlay(g, pid, e.ids));
      break;
    }
    case "fullHeal":
      a!.statuses = [];
      emit(g, { t: "cleanse", uids: [a!.uid] });
      healAll(g, [a!], a!.damage);
      break;
    case "shield":
      a!.shield = e.n;
      emit(g, { t: "shield", uid: a!.uid });
      break;
    case "switch": {
      const old = me.active!;
      old.statuses = [];
      me.bench = me.bench.map((b) => (b === target ? old : b));
      me.active = target!;
      log(g, tr(`Do walki staje: ${nameOf(target!)}.`, `${nameOf(target!)} steps up to fight.`));
      emit(g, { t: "swap", pid });
      break;
    }
    case "gust": {
      if (e.coin && !flip(g)) break;
      const old = foe.active!;
      foe.bench = foe.bench.map((b) => (b === target ? old : b));
      foe.active = target!;
      log(
        g,
        tr(
          `Na pierwszą linię wychodzi: ${nameOf(target!)}.`,
          `${nameOf(target!)} is dragged to the front line.`,
        ),
      );
      emit(g, { t: "swap", pid: other(pid) });
      break;
    }
    case "discardOppEnergy":
      if (e.coin && e.tailsHeal) {
        const h = coin(g);
        emit(g, { t: "coin", heads: h });
        if (!h) {
          const hurt = mostHurt(me);
          log(
            g,
            hurt
              ? tr(
                  `Reszka — ${nameOf(hurt)} odzyskuje ${e.tailsHeal}.`,
                  `Tails — ${nameOf(hurt)} recovers ${e.tailsHeal}.`,
                )
              : tr("Reszka — nikt nie jest ranny.", "Tails — nobody is injured."),
          );
          if (hurt) healAll(g, [hurt], e.tailsHeal);
          break;
        }
        log(g, tr("Orzeł!", "Heads!"));
      } else if (e.coin && !flip(g)) break;
      if (!(e.any ? target : foe.active)?.energy) break;
      discardEnergy(g, other(pid), e.any ? target! : foe.active!, 1);
      break;
    case "peek": {
      const top = me.deck[0]!;
      g.peek = { pid, uid: top.uid };
      log(
        g,
        pid === "me"
          ? tr(
              `Odkrywasz wierzchnią kartę: ${nameOf(top)}. Weź ją albo odrzuć i dobierz następną.`,
              `You reveal the top card: ${nameOf(top)}. Take it, or discard it and draw the next one.`,
            )
          : tr(
              "Pomioty podglądają wierzchnią kartę swojej talii.",
              "The fiends peek at the top card of their deck.",
            ),
      );
      emit(g, { t: "peek", pid, uid: top.uid, kept: null });
      break;
    }
    case "recoverCharacter": {
      const pick = recoverPick(g, pid)!;
      me.discard = me.discard.filter((c) => c !== pick);
      me.hand.push(pick);
      emit(g, { t: "draw", pid, n: 1 });
      log(
        g,
        tr(
          `Z odrzuconych wraca do ręki: ${nameOf(pick)}.`,
          `${nameOf(pick)} returns from the discard pile to the hand.`,
        ),
      );
      break;
    }
    case "recycle": {
      const rank = (c: CardInst) => {
        const d = getCard(c.cardId);
        return d.kind === "character" ? 0 : d.kind === "energy" ? 1 : 2;
      };
      const back = me.discard
        .filter((c) => c.uid !== card.uid)
        .sort((a, b) => rank(a) - rank(b))
        .slice(0, e.n);
      me.discard = me.discard.filter((c) => !back.includes(c));
      me.deck.push(...back);
      shuffle(g, me.deck);
      emit(g, { t: "shuffle", pid });
      const cards = tr(
        `${back.length} ${back.length === 1 ? "kartę" : back.length < 5 ? "karty" : "kart"}`,
        `${back.length} ${back.length === 1 ? "card" : "cards"}`,
      );
      say(
        g,
        pid,
        tr(
          `Wtasowujesz do talii ${cards} z odrzuconych.`,
          `You shuffle ${cards} from the discard pile into your deck.`,
        ),
        tr(
          `Pomioty wtasowują do talii ${cards} z odrzuconych.`,
          `The fiends shuffle ${cards} from the discard pile into their deck.`,
        ),
        (n) =>
          tr(
            `${n} wtasowuje do talii ${cards} z odrzuconych.`,
            `${n} shuffles ${cards} from the discard pile into their deck.`,
          ),
      );
      break;
    }
    case "search":
      g.search = { pid, discard: e.discard };
      say(
        g,
        pid,
        tr(
          `Odrzuć ${e.discard} karty z ręki i wybierz dowolną postać z talii.`,
          `Discard ${e.discard} cards from your hand and choose any character from your deck.`,
        ),
        tr("Pomioty przeszukują swoją talię.", "The fiends search their deck."),
        (n) => tr(`${n} przeszukuje swoją talię.`, `${n} searches their deck.`),
      );
      break;
    case "oppStatus":
      if (e.coin && !flip(g)) break;
      addStatus(g, foe.active!, e.s);
      break;
    case "disrupt": {
      shuffle(g, foe.hand);
      foe.deck.push(...foe.hand.splice(0));
      shuffle(g, foe.deck);
      emit(g, { t: "shuffle", pid: other(pid) });
      draw(g, other(pid), e.opp);
      draw(g, pid, e.self);
      say(
        g,
        pid,
        tr(
          `Rywal wtasowuje rękę i dobiera ${e.opp}, Ty dobierasz ${e.self}.`,
          `The rival shuffles their hand in and draws ${e.opp}, you draw ${e.self}.`,
        ),
        tr(
          `Wtasowujesz rękę do talii i dobierasz ${e.opp} karty. Pomioty dobierają ${e.self}.`,
          `You shuffle your hand into your deck and draw ${e.opp} cards. The fiends draw ${e.self}.`,
        ),
        (n) =>
          tr(
            `Wtasowujesz rękę do talii i dobierasz ${e.opp} karty. ${n} dobiera ${e.self}.`,
            `You shuffle your hand into your deck and draw ${e.opp} cards. ${n} draws ${e.self}.`,
          ),
      );
      break;
    }
    case "energyFromDeck": {
      let k = 0;
      me.deck = me.deck.filter((c) => {
        if (k < e.n && c.cardId === ENERGY_ID[me.side]) {
          k++;
          return false;
        }
        return true;
      });
      target!.energy += k;
      shuffle(g, me.deck);
      if (k) emit(g, { t: "attach", pid, uid: target!.uid, n: k });
      break;
    }
    case "kindle": {
      const k = takeDiscardEnergy(g, pid, e.n).length;
      target!.energy += k;
      emit(g, { t: "attach", pid, uid: target!.uid, n: k });
      log(
        g,
        tr(
          `${nameOf(target!)} dostaje energię z odrzuconych.`,
          `${nameOf(target!)} gets energy from the discard pile.`,
        ),
      );
      break;
    }
    case "energyFromDiscard": {
      const taken = takeDiscardEnergy(g, pid, e.n);
      me.hand.push(...taken);
      emit(g, { t: "draw", pid, n: taken.length });
      const cards =
        taken.length === 1
          ? tr("1 kartę", "1 card")
          : tr(`${taken.length} karty`, `${taken.length} cards`);
      say(
        g,
        pid,
        tr(
          `Z odrzuconych bierzesz do ręki ${cards} energii.`,
          `You take ${cards} of energy from the discard pile into your hand.`,
        ),
        tr(
          `Pomioty biorą z odrzuconych do ręki ${cards} Pokusy.`,
          `The fiends take ${cards} of Temptation from the discard pile into their hand.`,
        ),
        (n) =>
          tr(
            `${n} bierze z odrzuconych do ręki ${cards} energii.`,
            `${n} takes ${cards} of energy from the discard pile into their hand.`,
          ),
      );
      break;
    }
    case "council": {
      const energy = me.hand.find((c) => c.cardId === ENERGY_ID[me.side])!;
      me.hand = me.hand.filter((c) => c !== energy && c !== pope);
      me.discard.push(energy);
      me.bench.push(toInPlay(pope!, g.turnNo));
      say(
        g,
        pid,
        tr(
          `Odrzucasz Łaskę — na ławkę prosto z ręki wchodzi: ${nameOf(pope!)}.`,
          `You discard a Grace — ${nameOf(pope!)} goes onto the bench straight from your hand.`,
        ),
        tr(
          `Pomioty odrzucają energię i sadzają na ławce: ${nameOf(pope!)}.`,
          `The fiends discard energy and seat ${nameOf(pope!)} on their bench.`,
        ),
        (n) =>
          tr(
            `${n} odrzuca Łaskę — na ławkę prosto z ręki wchodzi: ${nameOf(pope!)}.`,
            `${n} discards a Grace — ${nameOf(pope!)} goes onto the bench straight from the hand.`,
          ),
      );
      emit(g, { t: "bench", pid, uid: pope!.uid });
      break;
    }
    case "skipEvolve": {
      const { card: evo, target: t } = skip!;
      me.hand = me.hand.filter((c) => c !== evo);
      say(
        g,
        pid,
        tr(
          `${nameOf(t)} od razu rozwija się w: ${nameOf(evo)}!`,
          `${nameOf(t)} evolves straight into ${nameOf(evo)}!`,
        ),
        tr(
          `Pomioty: ${nameOf(t)} od razu rozwija się w: ${nameOf(evo)}!`,
          `Fiends: ${nameOf(t)} evolves straight into ${nameOf(evo)}!`,
        ),
        (n) =>
          tr(
            `${n}: ${nameOf(t)} od razu rozwija się w: ${nameOf(evo)}!`,
            `${n}: ${nameOf(t)} evolves straight into ${nameOf(evo)}!`,
          ),
      );
      t.under.push({ uid: evo.uid, cardId: t.cardId, finish: t.finish });
      t.cardId = evo.cardId;
      t.finish = evo.finish;
      t.statuses = [];
      t.playedTurn = g.turnNo;
      emit(g, { t: "evolve", pid, uid: t.uid });
      break;
    }
    case "place":
      if (g.place)
        g.players[g.place.owner].discard.push({
          uid: g.nextUid++,
          cardId: g.place.cardId,
          finish: "plain",
        });
      g.place = { cardId: def.id, owner: pid };
      emit(g, { t: "place", pid, cardId: def.id });
      break;
  }
  return true;
}

/** The owner's character with the most damage (the active wins ties). */
function mostHurt(p: PlayerState): InPlay | undefined {
  return inPlay(p)
    .filter((c) => c.damage > 0)
    .reduce<InPlay | undefined>(
      (best, c) => (!best || c.damage > best.damage ? c : best),
      undefined,
    );
}

/** Coin flip of a trainer card (logged + animated). Returns heads. */
function flip(g: Game): boolean {
  const h = coin(g);
  emit(g, { t: "coin", heads: h });
  log(
    g,
    h
      ? tr("Orzeł!", "Heads!")
      : tr("Reszka — karta nie działa.", "Tails — the card has no effect."),
  );
  return h;
}
