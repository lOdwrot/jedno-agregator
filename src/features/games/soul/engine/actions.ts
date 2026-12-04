/** The reducer of a duel: every player (and computer) move goes through `dispatch`. */
import { baseCard, BENCH_SIZE, ENERGY_ID, getCard, isBasic } from "../data/cards";
import type { AttackDef, CardDef, CharacterDef } from "../data/types";
import {
  abilities,
  addStatus,
  defendedDamage,
  placeGuards,
  attackCost,
  allyDamage,
  bonusDamage,
  discardEnergy,
  endTurn,
  fuelMax,
  handEnergy,
  healAll,
  hurt,
  isWeak,
  popeBane,
  promoteUid,
  resolveKOs,
  retreatCost,
  startTurn,
} from "./combat";
import { canUseAbility, activateAbility } from "./abilities";
import { emit, recordFrames, type Frame } from "./events";
import { aiSetup, ready, redraw, setupTurn } from "./opening";
import { resolvePeek, resolveSearch } from "./peek";
import { playSupport } from "./support";
import {
  charDef,
  choicePending,
  coin,
  draw,
  findInPlay,
  hpLeft,
  inPlay,
  log,
  nameOf,
  other,
  say,
  toInPlay,
  type CardInst,
  type Game,
  type InPlay,
  type PlayerId,
} from "./state";
import { tr } from "../i18n/lang";

export type Action =
  /** Opening: shuffle the hand back and draw a new one (once). `pid` defaults to "me". */
  | { type: "redraw"; pid?: PlayerId }
  /** Opening: keep the hand; when both players are ready the coin is thrown. */
  | { type: "ready"; pid?: PlayerId }
  | { type: "chooseActive"; uid: number }
  | { type: "playBasic"; uid: number }
  | { type: "evolve"; uid: number; target: number }
  | { type: "attach"; uid: number; target: number }
  /** `with`: hand uid of a second card the support uses (the stage 2 of "skipEvolve"). */
  | { type: "support"; uid: number; target?: number; with?: number }
  | { type: "retreat"; target: number }
  | { type: "ability"; target: number }
  /** `fuel`: energy cards from hand burned by a "fuel" attack; `target`: benched character
   *  that gets the energy of a "searchEnergy" attack (default: the one with the fewest). */
  | { type: "attack"; index: number; fuel?: number; target?: number }
  | { type: "endTurn" }
  | { type: "promote"; uid: number }
  /** Answer to a peek card: keep the revealed top card, or discard it and draw. */
  | { type: "peek"; keep: boolean }
  /** Answer to an ultra-ball card: hand cards to discard + the character taken from the deck. */
  | { type: "search"; discard: number[]; pick: number };

const def = (c: CardInst): CardDef => getCard(c.cardId);
const canAct = (c: InPlay) => !c.statuses.includes("asleep") && !c.statuses.includes("paralyzed");

/* ── queries used by the UI and the AI ── */
export const canBench = (g: Game, pid: PlayerId, c: CardInst) =>
  g.phase === "main" &&
  !choicePending(g) &&
  g.turn === pid &&
  isBasic(def(c)) &&
  g.players[pid].bench.length < BENCH_SIZE;

export function evolveTargets(g: Game, pid: PlayerId, c: CardInst): InPlay[] {
  const d = def(c);
  if (
    g.phase !== "main" ||
    choicePending(g) ||
    g.turn !== pid ||
    d.kind !== "character" ||
    !d.evolvesFrom ||
    g.turnNo < 3
  )
    return [];
  return inPlay(g.players[pid]).filter(
    (t) => t.cardId === d.evolvesFrom && t.playedTurn < g.turnNo,
  );
}

export const canAttach = (g: Game, pid: PlayerId, c: CardInst) =>
  g.phase === "main" &&
  !choicePending(g) &&
  g.turn === pid &&
  !g.flags.energy &&
  c.cardId === ENERGY_ID[g.players[pid].side];

export function attackBlock(g: Game, pid: PlayerId, atk: AttackDef): string | null {
  const a = g.players[pid].active;
  if (g.phase !== "main" || g.turn !== pid || !a)
    return tr("To nie Twoja tura.", "It's not your turn.");
  if (choicePending(g)) return tr("Najpierw dokończ wybór kart.", "Finish choosing cards first.");
  if (g.turnNo === 1)
    return tr(
      "W pierwszej turze gry nie można atakować.",
      "You can't attack on the first turn of the game.",
    );
  if (a.statuses.includes("asleep")) return tr("Postać śpi.", "The character is asleep.");
  if (a.statuses.includes("paralyzed"))
    return tr("Postać jest zatrzymana.", "The character is stopped.");
  const cost = attackCost(g, pid, atk);
  if (a.energy < cost)
    return tr(`Potrzeba ${cost} — dołączono ${a.energy}.`, `Needs ${cost} — ${a.energy} attached.`);
  return null;
}

export function retreatBlock(g: Game, pid: PlayerId): string | null {
  const p = g.players[pid];
  if (g.phase !== "main" || g.turn !== pid || !p.active)
    return tr("To nie Twoja tura.", "It's not your turn.");
  if (choicePending(g)) return tr("Najpierw dokończ wybór kart.", "Finish choosing cards first.");
  if (!p.bench.length) return tr("Ławka jest pusta.", "The bench is empty.");
  if (g.flags.retreated) return tr("Wycofać można raz na turę.", "You can retreat once per turn.");
  if (!canAct(p.active))
    return tr(
      "Uśpiona lub zatrzymana postać nie może się wycofać.",
      "An asleep or stopped character can't retreat.",
    );
  if (p.active.energy < retreatCost(g, pid, p.active))
    return tr("Za mało dołączonych kart do wycofania.", "Not enough attached cards to retreat.");
  return null;
}

/** Benched characters to pick from for a "searchEnergy" attack — empty when there is no real choice. */
export function benchEnergyTargets(g: Game, pid: PlayerId, atk: AttackDef): InPlay[] {
  const me = g.players[pid];
  if (!atk.effects?.some((e) => e.k === "searchEnergy")) return [];
  if (!me.deck.some((c) => c.cardId === ENERGY_ID[me.side])) return [];
  return me.bench.length > 1 ? me.bench : [];
}

export { canUseAbility };

/* ── moves ── */
function attack(g: Game, pid: PlayerId, index: number, fuel = 0, target?: number): boolean {
  const me = g.players[pid];
  const a = me.active;
  if (!a || !g.players[other(pid)].active) return false;
  const atk = charDef(a).attacks[index];
  if (!atk || attackBlock(g, pid, atk)) return false;
  if (fuel < 0 || fuel > fuelMax(g, pid, atk)) return false;
  if (target !== undefined && !me.bench.some((b) => b.uid === target)) return false;
  const foe = g.players[other(pid)];
  const d = foe.active!;
  log(g, tr(`${nameOf(a)} używa: „${atk.name}”.`, `${nameOf(a)} uses “${atk.name}”.`));
  // `name` stays in the original wording: it keys the signature animations (board/signatures.ts)
  const key = (baseCard(a.cardId) as CharacterDef).attacks[index]?.name ?? atk.name;
  emit(g, { t: "attack", pid, uid: a.uid, target: d.uid, name: key, index });
  let raw = atk.damage > 0 ? atk.damage + bonusDamage(g, pid, a) + allyDamage(g, pid, a, atk) : 0;
  if (fuel > 0) {
    const burn = handEnergy(g, pid).slice(0, fuel);
    me.hand = me.hand.filter((c) => !burn.includes(c));
    me.discard.push(...burn);
    log(
      g,
      tr(
        `${nameOf(a)} odrzuca z ręki ${fuel} ${fuel === 1 ? "kartę" : "karty"} energii.`,
        `${nameOf(a)} discards ${fuel} energy ${fuel === 1 ? "card" : "cards"} from the hand.`,
      ),
    );
    emit(g, { t: "discardEnergy", uid: a.uid, n: fuel });
  }
  for (const e of atk.effects ?? []) {
    if (e.k === "fuel") raw += Math.min(fuel, e.max) * e.n;
    if (e.k === "coin") {
      const h = coin(g);
      log(g, h ? tr(`Orzeł! +${e.n}.`, `Heads! +${e.n}.`) : tr("Reszka.", "Tails."));
      emit(g, { t: "coin", heads: h });
      if (h) raw += e.n;
    }
    if (e.k === "revenge") raw += Math.floor(a.damage / 10) * e.n;
  }
  const full = defendedDamage(g, other(pid), a, d, raw);
  const guarded = placeGuards(g, d, full);
  const dmg = guarded ? 0 : full;
  if (guarded)
    log(
      g,
      tr(
        `Seminarium w Paradyżu: ${nameOf(d)} nie ulega ciosowi za ${full}.`,
        `Paradyż Seminary: ${nameOf(d)} withstands a ${full} blow.`,
      ),
    );
  hurt(g, d, dmg, dmg > 0 && isWeak(g, a, d));
  if (atk.damage > 0)
    log(g, tr(`${nameOf(d)} otrzymuje ${dmg} obrażeń.`, `${nameOf(d)} takes ${dmg} damage.`));
  for (const e of atk.effects ?? []) {
    switch (e.k) {
      case "heal":
        healAll(g, e.target === "all" ? inPlay(me) : [a], e.n);
        break;
      case "status":
        if (e.coin) {
          const h = coin(g);
          emit(g, { t: "coin", heads: h });
          if (h) addStatus(g, d, e.s);
          else log(g, tr("Reszka — bez efektu.", "Tails — no effect."));
        } else addStatus(g, d, e.s);
        break;
      case "bench":
        if (foe.bench.length && abilities(g, other(pid)).some((x) => x.k === "benchGuard")) {
          say(
            g,
            pid,
            tr("Klauzura chroni ławkę rywala.", "Enclosure protects the rival's bench."),
            tr("Klauzura chroni Twoją ławkę.", "Enclosure protects your bench."),
            () => tr("Klauzura chroni Twoją ławkę.", "Enclosure protects your bench."),
          );
          break;
        }
        for (const b of foe.bench) b.damage += e.n;
        if (foe.bench.length) {
          say(
            g,
            pid,
            tr(`Ławka rywala obrywa po ${e.n}.`, `The rival's bench takes ${e.n} each.`),
            tr(`Twoja ławka obrywa po ${e.n}.`, `Your bench takes ${e.n} each.`),
            () => tr(`Twoja ławka obrywa po ${e.n}.`, `Your bench takes ${e.n} each.`),
          );
          emit(g, { t: "benchDamage", uids: foe.bench.map((b) => b.uid), amount: e.n });
        }
        break;
      case "draw":
        draw(g, pid, e.n);
        break;
      case "recoil":
        hurt(g, a, e.n);
        break;
      case "cleanse":
        for (const c of inPlay(me)) c.statuses = [];
        emit(g, { t: "cleanse", uids: inPlay(me).map((c) => c.uid) });
        break;
      case "searchEnergy": {
        const t =
          me.bench.find((b) => b.uid === target) ??
          [...me.bench].sort((x, y) => x.energy - y.energy)[0];
        const i = me.deck.findIndex((c) => c.cardId === ENERGY_ID[me.side]);
        if (t && i >= 0) {
          me.deck.splice(i, 1);
          t.energy++;
          log(
            g,
            tr(
              `${nameOf(t)} dostaje 1 kartę energii z talii.`,
              `${nameOf(t)} gets 1 energy card from the deck.`,
            ),
          );
          emit(g, { t: "attach", pid, uid: t.uid, n: 1 });
        }
        break;
      }
      case "discardEnergy":
        discardEnergy(g, other(pid), d, 1);
        break;
      case "selfDiscard":
        if (a.energy)
          log(
            g,
            tr(
              `${nameOf(a)} traci ${Math.min(e.n, a.energy)} kart energii.`,
              `${nameOf(a)} loses ${Math.min(e.n, a.energy)} energy cards.`,
            ),
          );
        discardEnergy(g, pid, a, e.n);
        break;
      case "popeBane": {
        const left = hpLeft(g, d);
        if (!popeBane(atk, d) || left <= 0) break;
        say(
          g,
          pid,
          tr(
            `„${atk.name}”: papież ${nameOf(d)} od razu schodzi z pola!`,
            `“${atk.name}”: Pope ${nameOf(d)} leaves the field at once!`,
          ),
          tr(
            `„${atk.name}”: Twój papież ${nameOf(d)} od razu schodzi z pola!`,
            `“${atk.name}”: your pope ${nameOf(d)} leaves the field at once!`,
          ),
          () =>
            tr(
              `„${atk.name}”: Twój papież ${nameOf(d)} od razu schodzi z pola!`,
              `“${atk.name}”: your pope ${nameOf(d)} leaves the field at once!`,
            ),
        );
        hurt(g, d, left);
        break;
      }
    }
  }
  const needs = resolveKOs(g);
  if (g.phase === "over") return true;
  if (needs) {
    g.phase = "promote";
    g.promote = { who: needs, then: "endTurn" };
    return true;
  }
  endTurn(g);
  return true;
}

function apply(g: Game, a: Action): boolean {
  const ok = applyMove(g, a);
  if (ok && g.phase === "main") midTurnKOs(g);
  return ok;
}

/** A move during the turn can lower max HP (e.g. a place blocking `blessedHp`): knock-outs count at once. */
function midTurnKOs(g: Game) {
  const needs = resolveKOs(g);
  if (needs && g.phase !== "over") {
    g.phase = "promote";
    g.promote = { who: needs, then: "continue" };
  }
}

function applyMove(g: Game, a: Action): boolean {
  const pid = g.turn;
  const p = g.players[pid];
  const inHand = (uid: number) => p.hand.find((c) => c.uid === uid);
  if (g.phase === "opening") {
    if (a.type === "redraw") return redraw(g, a.pid ?? "me");
    return a.type === "ready" && ready(g, a.pid ?? "me");
  }
  // a revealed peek card must be answered before anything else happens
  if (g.peek) return a.type === "peek" && resolvePeek(g, pid, a.keep);
  if (g.search) return a.type === "search" && resolveSearch(g, pid, a.discard, a.pick);
  switch (a.type) {
    case "chooseActive": {
      // solo: only the human picks; two-player duel: whoever holds the card, once
      const who = setupOwner(g, a.uid);
      const me = who && g.players[who];
      const c = me?.hand.find((x) => x.uid === a.uid);
      if (setupTurn(g) !== who || !who || !me || !c || !isBasic(def(c))) return false;
      me.hand = me.hand.filter((x) => x !== c);
      me.active = toInPlay(c, 0);
      say(g, who, tr(`Do walki staje: ${nameOf(c)}.`, `${nameOf(c)} steps up to fight.`), "", (n) =>
        tr(`${n} wystawia do walki: ${nameOf(c)}.`, `${n} sends ${nameOf(c)} to fight.`),
      );
      emit(g, { t: "toActive", pid: who, uid: c.uid });
      if (!g.pvp) aiSetup(g);
      if (g.players.me.active && g.players.ai.active) startTurn(g, g.first);
      return true;
    }
    case "playBasic": {
      const c = inHand(a.uid);
      if (!c || !canBench(g, pid, c)) return false;
      p.hand = p.hand.filter((x) => x !== c);
      p.bench.push(toInPlay(c, g.turnNo));
      say(
        g,
        pid,
        tr(`Na ławkę siada: ${nameOf(c)}.`, `${nameOf(c)} sits on the bench.`),
        tr(`Na ławkę pomiotów wchodzi: ${nameOf(c)}.`, `${nameOf(c)} joins the fiends' bench.`),
        (n) =>
          tr(`Na ławkę gracza ${n} wchodzi: ${nameOf(c)}.`, `${nameOf(c)} joins ${n}'s bench.`),
      );
      emit(g, { t: "bench", pid, uid: c.uid });
      return true;
    }
    case "evolve": {
      const c = inHand(a.uid);
      const t = c && evolveTargets(g, pid, c).find((x) => x.uid === a.target);
      if (!c || !t) return false;
      p.hand = p.hand.filter((x) => x !== c);
      log(
        g,
        tr(`${nameOf(t)} rozwija się w: ${nameOf(c)}!`, `${nameOf(t)} evolves into ${nameOf(c)}!`),
      );
      t.under.push({ uid: c.uid, cardId: t.cardId, finish: t.finish });
      t.cardId = c.cardId;
      t.finish = c.finish;
      t.statuses = [];
      t.playedTurn = g.turnNo;
      emit(g, { t: "evolve", pid, uid: t.uid });
      return true;
    }
    case "attach": {
      const c = inHand(a.uid);
      const t = findInPlay(p, a.target);
      if (!c || !t || !canAttach(g, pid, c)) return false;
      p.hand = p.hand.filter((x) => x !== c);
      t.energy++;
      g.flags.energy = true;
      log(
        g,
        tr(
          `${nameOf(t)} otrzymuje: ${def(c).emoji} ${def(c).name}.`,
          `${nameOf(t)} gets ${def(c).emoji} ${def(c).name}.`,
        ),
      );
      emit(g, { t: "attach", pid, uid: t.uid, n: 1 });
      return true;
    }
    case "support": {
      const c = inHand(a.uid);
      return g.phase === "main" && !!c && playSupport(g, pid, c, a.target, a.with);
    }
    case "retreat": {
      const t = p.bench.find((b) => b.uid === a.target);
      if (!t || retreatBlock(g, pid)) return false;
      const old = p.active!;
      discardEnergy(g, pid, old, retreatCost(g, pid, old));
      old.statuses = [];
      p.bench = p.bench.map((b) => (b === t ? old : b));
      p.active = t;
      g.flags.retreated = true;
      log(
        g,
        tr(
          `${nameOf(old)} wycofuje się. Do walki staje: ${nameOf(t)}.`,
          `${nameOf(old)} retreats. ${nameOf(t)} steps up to fight.`,
        ),
      );
      emit(g, { t: "swap", pid });
      return true;
    }
    case "ability": {
      const t = findInPlay(p, a.target);
      if (!t || !canUseAbility(g, pid, t)) return false;
      activateAbility(g, pid, t);
      return true;
    }
    case "attack":
      return attack(g, pid, a.index, a.fuel ?? 0, a.target);
    case "endTurn":
      if (g.phase !== "main") return false;
      endTurn(g);
      return true;
    case "peek":
    case "search":
    case "redraw":
    case "ready":
      return false;
    case "promote": {
      const pr = g.promote;
      if (g.phase !== "promote" || !pr) return false;
      if (!g.players[pr.who].bench.some((b) => b.uid === a.uid)) return false;
      promoteUid(g, pr.who, a.uid);
      // two-player duel: both actives may have fallen at once — the other one picks next
      const next = other(pr.who);
      if (g.pvp && !g.players[next].active && g.players[next].bench.length) {
        g.promote = { who: next, then: pr.then };
        return true;
      }
      g.phase = "main";
      g.promote = null;
      if (pr.then === "endTurn") endTurn(g);
      else if (pr.then === "startNext") startTurn(g, other(g.turn));
      return true;
    }
  }
}

/** Like `dispatch`, plus the animation frames of everything that happened (move by move). */
/** Whose hand a setup card is in (solo: only the human sets up by hand). */
function setupOwner(g: Game, uid: number): PlayerId | null {
  for (const pid of g.pvp ? (["me", "ai"] as const) : (["me"] as const))
    if (g.players[pid].hand.some((c) => c.uid === uid)) return pid;
  return null;
}

/** Who may make this move now — used by the two-player sync to reject moves out of turn. */
export function actorOf(g: Game, a: Action): PlayerId | null {
  if (g.phase === "over") return null;
  if (g.phase === "opening")
    return a.type === "redraw" || a.type === "ready" ? (a.pid ?? "me") : null;
  if (g.phase === "setup") {
    const who = a.type === "chooseActive" ? setupOwner(g, a.uid) : null;
    return who && who === setupTurn(g) ? who : null;
  }
  if (g.phase === "promote") return a.type === "promote" ? (g.promote?.who ?? null) : null;
  return g.turn;
}

export function dispatchFrames(g: Game, a: Action): { state: Game; frames: Frame[] } {
  const { result, frames } = recordFrames(() => dispatch(g, a));
  return { state: result, frames: result === g ? [] : frames };
}

/** Pure: returns a new game state, or the same object if the move is not allowed. */
export function dispatch(g: Game, a: Action): Game {
  if (g.phase === "over") return g;
  const next = structuredClone(g);
  return apply(next, a) ? next : g;
}
