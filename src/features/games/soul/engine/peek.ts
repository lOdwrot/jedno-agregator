/** Peek cards (Różaniec, Powiadomienie — like Trekking Shoes): keep the revealed top card or swap it. */
import { getCard, isCharacter } from "../data/cards";
import { emit } from "./events";
import { draw, nameOf, say, shuffle, type Game, type PlayerId } from "./state";
import { tr } from "../i18n/lang";

/** Keep the revealed top card, or discard it and draw the next one (Trekking Shoes). */
export function resolvePeek(g: Game, pid: PlayerId, keep: boolean): boolean {
  const pk = g.peek;
  const me = g.players[pid];
  if (!pk || pk.pid !== pid) return false;
  g.peek = null;
  const i = me.deck.findIndex((c) => c.uid === pk.uid);
  if (i < 0) return true;
  const [card] = me.deck.splice(i, 1);
  if (keep) {
    me.hand.push(card!);
    say(
      g,
      pid,
      tr(`Bierzesz do ręki: ${nameOf(card!)}.`, `You take ${nameOf(card!)} into your hand.`),
      tr("Pomioty biorą kartę do ręki.", "The fiends take the card into their hand."),
      (n) => tr(`${n} bierze kartę do ręki.`, `${n} takes the card into their hand.`),
    );
    emit(g, { t: "peek", pid, uid: card!.uid, kept: true });
    return true;
  }
  me.discard.push(card!);
  say(
    g,
    pid,
    tr(
      `Odrzucasz: ${nameOf(card!)} i dobierasz kolejną kartę.`,
      `You discard ${nameOf(card!)} and draw another card.`,
    ),
    tr(
      `Pomioty odrzucają: ${nameOf(card!)} i dobierają kolejną kartę.`,
      `The fiends discard ${nameOf(card!)} and draw another card.`,
    ),
    (n) =>
      tr(
        `${n} odrzuca: ${nameOf(card!)} i dobiera kolejną kartę.`,
        `${n} discards ${nameOf(card!)} and draws another card.`,
      ),
  );
  emit(g, { t: "peek", pid, uid: card!.uid, kept: false });
  draw(g, pid, 1);
  return true;
}

/** Ultra-ball cards: discard the chosen hand cards, take the chosen character from the deck. */
export function resolveSearch(g: Game, pid: PlayerId, discard: number[], pick: number): boolean {
  const s = g.search;
  const me = g.players[pid];
  if (!s || s.pid !== pid) return false;
  const uids = new Set(discard);
  if (uids.size !== s.discard || discard.some((u) => !me.hand.some((c) => c.uid === u)))
    return false;
  const card = me.deck.find((c) => c.uid === pick);
  if (!card || !isCharacter(getCard(card.cardId))) return false;
  g.search = null;
  me.discard.push(...me.hand.filter((c) => uids.has(c.uid)));
  me.hand = me.hand.filter((c) => !uids.has(c.uid));
  me.deck = me.deck.filter((c) => c !== card);
  me.hand.push(card);
  shuffle(g, me.deck);
  emit(g, { t: "shuffle", pid });
  emit(g, { t: "draw", pid, n: 1 });
  say(
    g,
    pid,
    tr(`Do ręki trafia: ${nameOf(card)}.`, `${nameOf(card)} goes into your hand.`),
    tr(
      `Pomioty biorą z talii: ${nameOf(card)}.`,
      `The fiends take ${nameOf(card)} from their deck.`,
    ),
    (n) =>
      tr(`${n} bierze z talii: ${nameOf(card)}.`, `${n} takes ${nameOf(card)} from their deck.`),
  );
  return true;
}
