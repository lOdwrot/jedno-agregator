import { useState } from "react";
import { Button, ChipGroup, Icon, IconButton, Sheet } from "@/ui";
import { getCard } from "../data/cards";
import { cardNumberLabel } from "../data/numbers";
import { FINISH_LABEL, type Finish } from "../data/types";
import type { AlbumEntry } from "../collection/album";
import { sfx } from "../audio/sfx";
import { CardSwap } from "./CardSwap";
import { around, useSwap, type SwapDir } from "./swapNav";
import { tr } from "../i18n/lang";

const FINISH_MARK: Record<Finish, string> = { plain: "", gilded: "✦ ", stained: "❖ " };
const FINISHES: readonly Finish[] = ["plain", "gilded", "stained"];
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/**
 * An album card up close, full screen (slides up from the bottom): turn it in your hand,
 * switch between the prints (one chip each, a print you don't own shows ×0 and is locked) and — with the arrows by "Wróć do albumu" — between the
 * owned cards (`entries`, wrapping around). The card is scaled to the screen so its picture —
 * and the figures stepping out of it — are never cut off.
 */
export function AlbumCardDialog({
  entries,
  cardId,
  onSelect,
  sleeve,
  onClose,
}: {
  /** The owned cards one can flip through, in album order. */
  entries: readonly AlbumEntry[];
  /** The card shown, null = closed. */
  cardId: string | null;
  onSelect: (cardId: string) => void;
  /** The player's sleeve, shown on the card's back. */
  sleeve?: string;
  onClose: () => void;
}) {
  const entry = entries.find((e) => e.cardId === cardId) ?? null;
  return (
    <Sheet
      open={!!entry}
      onClose={onClose}
      side="bottom"
      title={entry ? getCard(entry.cardId).name : "Karta"}
      description={entry ? `Nr ${cardNumberLabel(entry.cardId)}` : undefined}
    >
      {entry && (
        <Body
          entries={entries}
          entry={entry}
          onSelect={onSelect}
          sleeve={sleeve}
          onClose={onClose}
        />
      )}
    </Sheet>
  );
}

function Body({
  entries,
  entry,
  onSelect,
  sleeve,
  onClose,
}: {
  entries: readonly AlbumEntry[];
  entry: AlbumEntry;
  onSelect: (cardId: string) => void;
  sleeve?: string;
  onClose: () => void;
}) {
  const [picked, setPicked] = useState<Record<string, Finish>>({});
  const [swap, turn] = useSwap();
  const chosen = picked[entry.cardId];
  const finish = chosen && entry.copies[chosen] > 0 ? chosen : (entry.best ?? "plain");
  const at = entries.indexOf(entry);
  const many = entries.length > 1;
  const neighbour = (d: SwapDir) => entries[(at + d + entries.length) % entries.length] ?? entry;
  const go = (d: SwapDir) => {
    turn(d);
    sfx.draw();
    onSelect(neighbour(d).cardId);
  };
  const near = (d: SwapDir) => getCard(neighbour(d).cardId);
  return (
    <div className="mx-auto flex h-full max-w-3xl flex-col gap-2">
      {/* always all three prints (0 = locked), so the layout never jumps between cards */}
      <ChipGroup
        label={tr("Wersja karty", "Card print")}
        value={finish}
        onChange={(v) => v && setPicked((p) => ({ ...p, [entry.cardId]: v as Finish }))}
        size="sm"
        className="shrink-0 justify-center gap-1.5"
        options={FINISHES.map((f) => ({
          value: f,
          label: `${FINISH_MARK[f]}${cap(FINISH_LABEL[f])} ×${entry.copies[f]}`,
          disabled: entry.copies[f] === 0,
        }))}
      />
      <CardSwap
        cardId={entry.cardId}
        finish={finish}
        sleeve={sleeve}
        swap={swap}
        preload={around(entries, at).map((e) => e.cardId)}
        className="-mx-4 flex-1 sm:mx-0"
      />
      <p className="text-center text-xs text-ink-muted">
        <span aria-hidden="true">↔ </span>
        {tr("Obracaj palcem lub strzałkami", "Turn it with a finger or the arrow keys")}
      </p>
      <p className="sr-only" aria-live="polite">
        {many &&
          tr(
            `Karta ${at + 1} z ${entries.length}: ${getCard(entry.cardId).name}`,
            `Card ${at + 1} of ${entries.length}: ${getCard(entry.cardId).name}`,
          )}
      </p>
      <div className="flex shrink-0 items-center gap-2">
        {many && (
          <IconButton
            variant="soft"
            label={`${tr("Poprzednia karta", "Previous card")}: ${near(-1).name}`}
            onClick={() => go(-1)}
          >
            <Icon name="chevronLeft" />
          </IconButton>
        )}
        <Button variant="navy" fullWidth onClick={onClose} className="min-w-0 flex-1">
          {tr("Wróć do albumu", "Back to the album")}
        </Button>
        {many && (
          <IconButton
            variant="soft"
            label={`${tr("Następna karta", "Next card")}: ${near(1).name}`}
            onClick={() => go(1)}
          >
            <Icon name="chevronRight" />
          </IconButton>
        )}
      </div>
    </div>
  );
}
