import { Button, Icon, IconButton, Sheet } from "@/ui";
import { BESTIARY_SIZE, formatBestiaryNumber } from "../data/bestiaryNumbers";
import type { BestiaryEntry } from "../collection/bestiary";
import { sfx } from "../audio/sfx";
import { CardSwap } from "../album/CardSwap";
import { around, useSwap, type SwapDir } from "../album/swapNav";
import { tr } from "../i18n/lang";

/**
 * A recognized demon card up close, full screen (slides up from the bottom), like the album:
 * turn it in your hand (3D, `TiltCard` via `CardSwap`), read its lesson on the face and flip
 * through the other recognized cards with the arrows beside "Wróć do bestiariusza".
 */
export function BestiaryCardDialog({
  entries,
  cardId,
  onSelect,
  onClose,
}: {
  /** The recognized cards one can flip through, in bestiary order. */
  entries: readonly BestiaryEntry[];
  /** The card shown, null = closed. */
  cardId: string | null;
  onSelect: (cardId: string) => void;
  onClose: () => void;
}) {
  const entry = entries.find((e) => e.card.id === cardId) ?? null;
  return (
    <Sheet
      open={!!entry}
      onClose={onClose}
      side="bottom"
      title={entry ? entry.card.name : tr("Karta", "Card")}
      description={
        entry
          ? `${tr("Nr", "No.")} ${formatBestiaryNumber(entry.number)}/${BESTIARY_SIZE}`
          : undefined
      }
    >
      {entry && <Body entries={entries} entry={entry} onSelect={onSelect} onClose={onClose} />}
    </Sheet>
  );
}

function Body({
  entries,
  entry,
  onSelect,
  onClose,
}: {
  entries: readonly BestiaryEntry[];
  entry: BestiaryEntry;
  onSelect: (cardId: string) => void;
  onClose: () => void;
}) {
  const [swap, turn] = useSwap();
  const at = entries.indexOf(entry);
  const many = entries.length > 1;
  const neighbour = (d: SwapDir) => entries[(at + d + entries.length) % entries.length] ?? entry;
  const go = (d: SwapDir) => {
    turn(d);
    sfx.draw();
    onSelect(neighbour(d).card.id);
  };
  return (
    <div className="mx-auto flex h-full max-w-3xl flex-col gap-2">
      <CardSwap
        cardId={entry.card.id}
        finish="plain"
        swap={swap}
        preload={around(entries, at).map((e) => e.card.id)}
        showLesson
        className="-mx-4 flex-1 sm:mx-0"
      />
      <p className="text-center text-xs text-ink-muted">
        <span aria-hidden="true">↔ </span>Obracaj palcem lub strzałkami
      </p>
      <p className="text-center text-sm font-bold text-navy">Spotkana w walce: {entry.seen}×</p>
      <p className="sr-only" aria-live="polite">
        {many &&
          tr(
            `Karta ${at + 1} z ${entries.length}: ${entry.card.name}`,
            `Card ${at + 1} of ${entries.length}: ${entry.card.name}`,
          )}
      </p>
      <div className="flex shrink-0 items-center gap-2">
        {many && (
          <IconButton
            variant="soft"
            label={tr(
              `Poprzednia karta: ${neighbour(-1).card.name}`,
              `Previous card: ${neighbour(-1).card.name}`,
            )}
            onClick={() => go(-1)}
          >
            <Icon name="chevronLeft" />
          </IconButton>
        )}
        <Button variant="navy" fullWidth onClick={onClose} className="min-w-0 flex-1">
          {tr("Wróć do bestiariusza", "Back to the bestiary")}
        </Button>
        {many && (
          <IconButton
            variant="soft"
            label={tr(
              `Następna karta: ${neighbour(1).card.name}`,
              `Next card: ${neighbour(1).card.name}`,
            )}
            onClick={() => go(1)}
          >
            <Icon name="chevronRight" />
          </IconButton>
        )}
      </div>
    </div>
  );
}
