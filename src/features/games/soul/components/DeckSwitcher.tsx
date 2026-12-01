import { useState } from "react";
import { ChipGroup, Icon } from "@/ui";
import { cn } from "@/lib/cn";
import { DECK_SIZE } from "../data/cards";
import { activeDeckIndex, deckSlots, shownName, slotSize, switchDeck } from "../collection/decks";
import type { Profile } from "../collection/profile";
import { activeSleeve } from "../sleeves/shop";
import { DeckListDialog } from "./DeckListDialog";
import { tr } from "../i18n/lang";

/**
 * Pick the active deck (remembered in the saved profile, so it survives a reload). Each chip
 * has a joined "i" button that opens the read-only list of that deck (`DeckListDialog`).
 */
export function DeckSwitcher({
  profile,
  update,
  className,
}: {
  profile: Profile;
  update: (fn: (p: Profile) => Profile) => void;
  className?: string;
}) {
  const [shown, setShown] = useState<number | null>(null);
  const slots = deckSlots(profile);
  const options = slots.map((s, i) => {
    const name = shownName(s, i);
    const size = slotSize(s);
    return {
      value: String(i),
      label: (
        <>
          {name}{" "}
          <span className="font-normal">
            · {size}/{DECK_SIZE}
          </span>
        </>
      ),
      ariaLabel: tr(
        `${name}, ${size} z ${DECK_SIZE} kart`,
        `${name}, ${size} of ${DECK_SIZE} cards`,
      ),
      action: {
        label: tr(`Informacje o talii: ${name}`, `Deck info: ${name}`),
        icon: <Icon name="info" size={20} />,
        onClick: () => setShown(i),
      },
    };
  });
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <p className="text-sm font-bold text-navy">{tr("Aktywna talia", "Active deck")}</p>
      <ChipGroup
        label={tr("Aktywna talia", "Active deck")}
        options={options}
        value={String(activeDeckIndex(profile))}
        onChange={(v) => v !== null && update((p) => switchDeck(p, Number(v)))}
      />
      <DeckListDialog
        slot={shown === null ? null : (slots[shown] ?? null)}
        index={shown ?? 0}
        sleeve={activeSleeve(profile)}
        onClose={() => setShown(null)}
      />
    </div>
  );
}
