import { getCard } from "./cards";
import { ENERGY_LABEL, type CardDef } from "./types";
import { bi, tr } from "../i18n/lang";

/** What a card is, at a glance: basic character, evolution stage, item, supporter, place or energy. */
export type CardType = "basic" | "stage1" | "stage2" | "item" | "supporter" | "place" | "energy";

export const CARD_TYPE_INFO: Record<CardType, { icon: string; label: string }> = {
  basic: bi({ icon: "🌱" }, { label: ["Postać podstawowa", "Basic character"] }),
  stage1: bi({ icon: "🌿" }, { label: ["Rozwój I", "Stage 1"] }),
  stage2: bi({ icon: "🌳" }, { label: ["Rozwój II", "Stage 2"] }),
  item: bi({ icon: "🎒" }, { label: ["Przedmiot", "Item"] }),
  supporter: bi({ icon: "🤝" }, { label: ["Pomocnik", "Supporter"] }),
  place: bi({ icon: "🏛️" }, { label: ["Miejsce", "Place"] }),
  energy: bi({ icon: "✨" }, { label: ["Energia", "Energy"] }),
};

/** Evolution depth of a character: 0 basic, 1 stage 1, 2 stage 2. */
export function evolutionStage(c: CardDef): number {
  let n = 0;
  for (let d = c; d.kind === "character" && d.evolvesFrom; d = getCard(d.evolvesFrom)) n++;
  return n;
}

export function cardType(c: CardDef): CardType {
  if (c.kind !== "character") return c.kind;
  const s = evolutionStage(c);
  return s === 0 ? "basic" : s === 1 ? "stage1" : "stage2";
}

/** Icon + label of the card's type (energy shows its side's own symbol: ✨ grace, 🔥 temptation). */
export function cardTypeBadge(c: CardDef): { type: CardType; icon: string; label: string } {
  const type = cardType(c);
  const info = CARD_TYPE_INFO[type];
  return {
    type,
    icon: type === "energy" ? ENERGY_LABEL[c.side].emoji : info.icon,
    label:
      type === "energy" ? `${tr("Energia", "Energy")}: ${ENERGY_LABEL[c.side].name}` : info.label,
  };
}
