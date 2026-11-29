import { getCard } from "../data/cards";
import { parseKey, type CardKey } from "../collection/profile";

/** Indent of an evolution stage in deck lists (0 = basic). */
export const STAGE_PAD = ["pl-2", "pl-7", "pl-12", "pl-16"] as const;

/** Evolution depth of a card (0 = basic). */
function depth(cardId: string): number {
  const c = getCard(cardId);
  return c.kind === "character" && c.evolvesFrom ? 1 + depth(c.evolvesFrom) : 0;
}

/**
 * Evolution stage of row i, counted from the first card of the line (other finishes share the
 * stage; sibling evolutions — e.g. every pope from the candidate — share it too).
 */
export function stageOf(stack: readonly CardKey[], i: number) {
  const stage = depth(parseKey(stack[i]!).cardId) - depth(parseKey(stack[0]!).cardId);
  return Math.min(stage, STAGE_PAD.length - 1);
}

/** Whether row i of an evolution stack is a later stage (not just another finish of the card above). */
export function isNextStage(stack: readonly CardKey[], i: number) {
  return parseKey(stack[i]!).cardId !== parseKey(stack[i - 1]!).cardId;
}
