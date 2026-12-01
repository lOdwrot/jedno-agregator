import { useState } from "react";
import { Button, Dialog, Icon, IconButton } from "@/ui";
import { getCard } from "../data/cards";
import type { CardInst } from "../engine/state";
import { DUEL_CARD_PANEL, DuelCardDetail } from "./DuelCardDetail";
import { CardMini } from "./CardMini";
import { tr } from "../i18n/lang";

/** Small "i" badge on a card tile: opens the card details without choosing the card. */
export function CardInfoButton({ c, onInfo }: { c: CardInst; onInfo: (c: CardInst) => void }) {
  return (
    <IconButton
      variant="glass"
      label={`${tr("Szczegóły karty", "Card details")}: ${getCard(c.cardId).name}`}
      onClick={() => onInfo(c)}
      className="absolute -top-2 -right-2 z-10"
    >
      <Icon name="info" className="size-5" />
    </IconButton>
  );
}

/** Full card face in a dialog — a look only, no actions. */
export function CardDetailDialog({
  card,
  onClose,
}: {
  card: CardInst | null;
  onClose: () => void;
}) {
  return (
    <Dialog
      open={!!card}
      onClose={onClose}
      title={card ? getCard(card.cardId).name : tr("Karta", "Card")}
      hideTitle
      size="lg"
      panelClassName={DUEL_CARD_PANEL}
    >
      {card && (
        <DuelCardDetail cardId={card.cardId} finish={card.finish}>
          <Button variant="navy" fullWidth onClick={onClose}>
            {tr("Wróć do wyboru", "Back to the choice")}
          </Button>
        </DuelCardDetail>
      )}
    </Dialog>
  );
}

/** "Spójrz na rękę" — the hand at a glance while a choice is pending; tap a card for its details. */
export function HandDialog({
  hand,
  open,
  onClose,
}: {
  hand: CardInst[];
  open: boolean;
  onClose: () => void;
}) {
  const [detail, setDetail] = useState<CardInst | null>(null);
  const close = () => {
    setDetail(null);
    onClose();
  };
  return (
    <Dialog
      open={open}
      onClose={close}
      title={detail ? getCard(detail.cardId).name : tr("Twoja ręka", "Your hand")}
      hideTitle={!!detail}
      description={
        detail
          ? undefined
          : tr("Dotknij karty, aby zobaczyć jej szczegóły.", "Tap a card to see its details.")
      }
      size={detail ? "lg" : "md"}
      panelClassName={detail ? DUEL_CARD_PANEL : undefined}
    >
      {detail ? (
        <DuelCardDetail cardId={detail.cardId} finish={detail.finish}>
          <Button variant="navy" fullWidth onClick={() => setDetail(null)}>
            {tr("Wróć do ręki", "Back to the hand")}
          </Button>
        </DuelCardDetail>
      ) : (
        <div className="flex flex-col gap-4">
          {hand.length ? (
            <ul className="grid grid-cols-3 gap-2 sm:grid-cols-4">
              {hand.map((c) => (
                <li key={c.uid}>
                  <button
                    type="button"
                    aria-label={`${tr("Szczegóły karty", "Card details")}: ${getCard(c.cardId).name}`}
                    onClick={() => setDetail(c)}
                    className="block aspect-[5/7] w-full rounded-card transition-transform hover:scale-[1.02]"
                  >
                    <CardMini cardId={c.cardId} finish={c.finish} />
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p>{tr("Nie masz kart na ręce.", "You have no cards in your hand.")}</p>
          )}
          <Button fullWidth onClick={close}>
            {tr("Wróć do wyboru", "Back to the choice")}
          </Button>
        </div>
      )}
    </Dialog>
  );
}
