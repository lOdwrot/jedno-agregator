import { useState } from "react";
import { Badge, Button, Sheet } from "@/ui";
import { cn } from "@/lib/cn";
import { DECK_SIZE, getCard, isBasic, MIN_BASICS } from "../data/cards";
import { FINISH_LABEL, RARITY_LABEL, RARITY_SYMBOL } from "../data/types";
import { groupDeckKeys } from "../collection/deckGroups";
import { shownName, slotSize, type DeckSlot } from "../collection/decks";
import { parseKey, type CardKey } from "../collection/profile";
import { TiltCard } from "../album/TiltCard";
import { CardArt } from "./CardArt";
import { CardTypeIcon } from "./CardTypeIcon";
import { isNextStage, STAGE_PAD, stageOf } from "./deckStages";
import { tr } from "../i18n/lang";

/**
 * A read-only, good-looking list of one deck slot (opened by the "i" next to a deck chip):
 * the same sections and evolution lines as the deck builder, but only the cards in the deck,
 * each with its count. Tap a card to turn it in your hand.
 */
export function DeckListDialog({
  slot,
  index,
  sleeve,
  onClose,
}: {
  /** The deck shown, null = closed. */
  slot: DeckSlot | null;
  index: number;
  sleeve?: string;
  onClose: () => void;
}) {
  return (
    <Sheet
      open={!!slot}
      onClose={onClose}
      side="bottom"
      title={slot ? shownName(slot, index) : tr("Talia", "Deck")}
      description={slot ? `${slotSize(slot)} / ${DECK_SIZE} ${tr("kart", "cards")}` : undefined}
    >
      {slot && <Body slot={slot} sleeve={sleeve} onClose={onClose} />}
    </Sheet>
  );
}

function Body({ slot, sleeve, onClose }: { slot: DeckSlot; sleeve?: string; onClose: () => void }) {
  const [preview, setPreview] = useState<CardKey | null>(null);
  if (preview) {
    const { cardId, finish } = parseKey(preview);
    return (
      <div className="mx-auto flex h-full max-w-3xl flex-col gap-2">
        <div className="-mx-4 flex min-h-0 flex-1 flex-col sm:mx-0">
          <TiltCard cardId={cardId} finish={finish} sleeve={sleeve} fit />
        </div>
        <p className="text-center text-xs text-ink-muted">
          <span aria-hidden="true">↔ </span>
          {tr("Obracaj palcem lub strzałkami", "Turn it with a finger or the arrow keys")}
        </p>
        <Button variant="navy" fullWidth onClick={() => setPreview(null)} className="shrink-0">
          {tr("Wróć do listy", "Back to the list")}
        </Button>
      </div>
    );
  }
  const count = (k: CardKey) => slot.deck.filter((x) => x === k).length;
  const groups = groupDeckKeys([...new Set(slot.deck)]);
  const basics = slot.deck.filter((k) => isBasic(getCard(parseKey(k).cardId))).length;
  const size = slotSize(slot);
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-4 pb-2">
      <ul className="grid grid-cols-3 gap-2 text-center sm:grid-cols-4">
        <Stat
          label={tr("Kart w talii", "Cards in deck")}
          value={`${size}/${DECK_SIZE}`}
          warn={size !== DECK_SIZE}
        />
        <Stat label={tr("Podstawowe", "Basic")} value={String(basics)} warn={basics < MIN_BASICS} />
        <Stat label={tr("Łaska", "Grace")} value={`✨ ${slot.energy}`} warn={slot.energy < 4} />
        <Stat
          label={tr("Różnych kart", "Different cards")}
          value={String(new Set(slot.deck.map((k) => parseKey(k).cardId)).size)}
          className="hidden sm:block"
        />
      </ul>
      {size === 0 && (
        <p className="text-ink-muted">{tr("Ta talia jest pusta.", "This deck is empty.")}</p>
      )}
      {groups.map((g) => (
        <section key={g.id} aria-labelledby={`decklist-${g.id}`} className="flex flex-col gap-2">
          <h3 id={`decklist-${g.id}`} className="font-display text-lg font-extrabold text-navy">
            {g.label}{" "}
            <span className="text-sm font-bold text-ink-muted">
              ({g.stacks.flat().reduce((n, k) => n + count(k), 0)})
            </span>
          </h3>
          <ul className="grid grid-cols-1 items-start gap-2 sm:grid-cols-2">
            {g.stacks.map((stack) => (
              <li
                key={stack[0]}
                className="min-w-0 overflow-hidden rounded-card bg-surface shadow-card ring-1 ring-line"
              >
                <ol>
                  {stack.map((k, i) => (
                    <li key={k} className={i > 0 ? "border-t border-line" : undefined}>
                      {i > 0 && isNextStage(stack, i) && (
                        <span
                          aria-hidden="true"
                          className={cn(
                            "-mb-2 block pt-1 text-xs text-ink-muted",
                            STAGE_PAD[stageOf(stack, i)],
                          )}
                        >
                          ↓ {tr("ewoluuje", "evolves")}
                        </span>
                      )}
                      <Row
                        cardKey={k}
                        count={count(k)}
                        onPreview={() => setPreview(k)}
                        className={STAGE_PAD[stageOf(stack, i)]}
                      />
                    </li>
                  ))}
                </ol>
              </li>
            ))}
          </ul>
        </section>
      ))}
      {slot.energy > 0 && (
        <section aria-labelledby="decklist-energy" className="flex flex-col gap-2">
          <h3 id="decklist-energy" className="font-display text-lg font-extrabold text-navy">
            Łaska <span className="text-sm font-bold text-ink-muted">({slot.energy})</span>
          </h3>
          <p className="flex items-center gap-3 self-start rounded-card bg-surface px-4 py-2 font-bold text-navy shadow-card ring-1 ring-line">
            <span aria-hidden="true" className="text-2xl">
              ✨
            </span>
            {tr("Łaska", "Grace")}
            <Count n={slot.energy} />
          </p>
        </section>
      )}
      <Button variant="navy" onClick={onClose} className="self-center">
        {tr("Zamknij", "Close")}
      </Button>
    </div>
  );
}

function Stat({
  label,
  value,
  warn,
  className,
}: {
  label: string;
  value: string;
  warn?: boolean;
  className?: string;
}) {
  return (
    <li
      className={cn(
        "rounded-card px-2 py-2",
        warn ? "bg-danger/12 text-danger" : "bg-navy text-white",
        className,
      )}
    >
      <span className="block font-display text-xl font-extrabold tabular-nums">{value}</span>
      <span className="block text-xs font-bold">{label}</span>
    </li>
  );
}

const Count = ({ n }: { n: number }) => (
  <span className="ml-auto grid min-w-10 shrink-0 place-items-center rounded-pill bg-navy px-2.5 py-1 font-display text-base font-extrabold text-white tabular-nums">
    ×{n}
  </span>
);

function Row({
  cardKey,
  count,
  onPreview,
  className,
}: {
  cardKey: CardKey;
  count: number;
  onPreview: () => void;
  className?: string;
}) {
  const { cardId, finish } = parseKey(cardKey);
  const c = getCard(cardId);
  return (
    <button
      type="button"
      onClick={onPreview}
      aria-label={`${c.name}${finish !== "plain" ? `, ${FINISH_LABEL[finish]}` : ""} × ${count} — ${tr("podgląd karty", "card preview")}`}
      className={cn(
        "flex min-h-14 w-full items-center gap-3 p-2 pr-3 text-left transition-colors hover:bg-surface-muted",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="relative grid size-12 shrink-0 place-items-center overflow-hidden rounded-lg bg-surface-muted"
      >
        <CardArt cardId={cardId} emojiClass="text-2xl" />
        <CardTypeIcon
          cardId={cardId}
          size="sm"
          className="absolute top-0.5 left-0.5 size-[1.15rem] text-[0.6rem] ring-1"
        />
      </span>
      <span aria-hidden="true" className="min-w-0 flex-1">
        <span className="block truncate font-bold text-navy">{c.name}</span>
        <span className="flex flex-wrap items-center gap-1 text-xs text-ink-muted">
          <span>
            {RARITY_SYMBOL[c.rarity]} {RARITY_LABEL[c.rarity]}
          </span>
          {finish !== "plain" && <Badge tone="accent">{FINISH_LABEL[finish]}</Badge>}
        </span>
      </span>
      <span aria-hidden="true" className="contents">
        <Count n={count} />
      </span>
    </button>
  );
}
