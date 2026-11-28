import { useState } from "react";
import { Button, ChipGroup, Sheet } from "@/ui";
import { getCard } from "../data/cards";
import { cardNumberLabel } from "../data/numbers";
import { FINISH_LABEL, type Finish } from "../data/types";
import type { AlbumEntry } from "../collection/album";
import { TiltCard } from "./TiltCard";

const FINISH_MARK: Record<Finish, string> = { plain: "", gilded: "✦ ", stained: "❖ " };

/**
 * An album card up close, full screen (slides up from the bottom): turn it in your hand,
 * switch between the owned prints. The card is scaled to the screen so its picture — and the
 * figures stepping out of it — are never cut off.
 */
export function AlbumCardDialog({
  entry,
  sleeve,
  onClose,
}: {
  entry: AlbumEntry | null;
  /** The player's sleeve, shown on the card's back. */
  sleeve?: string;
  onClose: () => void;
}) {
  return (
    <Sheet
      open={!!entry}
      onClose={onClose}
      side="bottom"
      title={entry ? getCard(entry.cardId).name : "Karta"}
      description={entry ? `Nr ${cardNumberLabel(entry.cardId)}` : undefined}
    >
      {entry && <Body key={entry.cardId} entry={entry} sleeve={sleeve} onClose={onClose} />}
    </Sheet>
  );
}

function Body({
  entry,
  sleeve,
  onClose,
}: {
  entry: AlbumEntry;
  sleeve?: string;
  onClose: () => void;
}) {
  const [finish, setFinish] = useState<Finish>(entry.best ?? "plain");
  return (
    <div className="mx-auto flex h-full max-w-3xl flex-col gap-2">
      {entry.finishes.length > 1 && (
        <ChipGroup
          label="Wersja karty"
          value={finish}
          onChange={(v) => v && setFinish(v as Finish)}
          options={entry.finishes.map((f) => ({
            value: f,
            label: `${FINISH_MARK[f]}${FINISH_LABEL[f]} ×${entry.copies[f]}`,
          }))}
        />
      )}
      <TiltCard
        key={finish}
        cardId={entry.cardId}
        finish={finish}
        sleeve={sleeve}
        fit
        className="-mx-4 flex-1 sm:mx-0"
      />
      <p className="text-center text-xs text-ink-muted">
        <span aria-hidden="true">↔ </span>Obracaj palcem lub strzałkami
      </p>
      <p className="text-center text-sm font-bold text-navy">
        Masz: {entry.finishes.map((f) => `${entry.copies[f]}× ${FINISH_LABEL[f]}`).join(", ")}
      </p>
      <Button variant="navy" fullWidth onClick={onClose} className="shrink-0">
        Wróć do albumu
      </Button>
    </div>
  );
}
