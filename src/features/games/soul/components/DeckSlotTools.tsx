import { useState } from "react";
import { Button, Dialog, TextField, useToast } from "@/ui";
import {
  activeDeckIndex,
  clearActiveDeck,
  copyActiveDeck,
  deckSlots,
  MAX_DECK_NAME,
  renameDeck,
  shownName,
  slotSize,
} from "../collection/decks";
import type { Profile } from "../collection/profile";
import { tr } from "../i18n/lang";

/** Name of the active deck, copy it to another slot, start it over. */
export function DeckSlotTools({
  profile,
  update,
}: {
  profile: Profile;
  update: (fn: (p: Profile) => Profile) => void;
}) {
  const [confirm, setConfirm] = useState<{ kind: "copy"; to: number } | { kind: "clear" } | null>(
    null,
  );
  const { toast } = useToast();
  const active = activeDeckIndex(profile);
  const slots = deckSlots(profile);
  const activeName = shownName(slots[active]!, active);
  const others = slots.map((s, i) => ({ s, i })).filter(({ i }) => i !== active);

  const copy = (to: number) => {
    update((p) => copyActiveDeck(p, to));
    toast(
      tr(
        `Skopiowano do: ${shownName(slots[to]!, to)}.`,
        `Copied to: ${shownName(slots[to]!, to)}.`,
      ),
      {
        tone: "success",
      },
    );
    setConfirm(null);
  };

  return (
    <div className="flex flex-col gap-3">
      <TextField
        label={tr("Nazwa talii", "Deck name")}
        value={slots[active]!.name}
        maxLength={MAX_DECK_NAME}
        onChange={(v) => update((p) => renameDeck(p, active, v))}
        className="max-w-xs"
      />
      <div className="flex flex-wrap gap-2">
        {others.map(({ s, i }) => (
          <Button
            key={i}
            size="sm"
            variant="outline"
            onClick={() => (slotSize(s) > 0 ? setConfirm({ kind: "copy", to: i }) : copy(i))}
          >
            {tr("Skopiuj do:", "Copy to:")} {shownName(s, i)}
          </Button>
        ))}
        <Button
          size="sm"
          variant="ghost"
          disabled={slotSize(slots[active]!) === 0}
          onClick={() => setConfirm({ kind: "clear" })}
        >
          {tr("Wyczyść talię", "Clear the deck")}
        </Button>
      </div>

      <Dialog
        open={!!confirm}
        onClose={() => setConfirm(null)}
        title={
          confirm?.kind === "clear"
            ? tr("Wyczyścić talię?", "Clear the deck?")
            : tr("Nadpisać talię?", "Overwrite the deck?")
        }
        size="sm"
      >
        {confirm && (
          <div className="flex flex-col gap-4">
            <p>
              {confirm.kind === "clear"
                ? tr(
                    `Wszystkie karty wrócą z talii „${activeName}” do kolekcji.`,
                    `All cards from the deck “${activeName}” will go back to the collection.`,
                  )
                : tr(
                    `Talia „${shownName(slots[confirm.to]!, confirm.to)}” zostanie zastąpiona kopią „${activeName}”.`,
                    `The deck “${shownName(slots[confirm.to]!, confirm.to)}” will be replaced with a copy of “${activeName}”.`,
                  )}
            </p>
            <div className="flex flex-wrap gap-2">
              <Button
                onClick={() => {
                  if (confirm.kind === "copy") copy(confirm.to);
                  else {
                    update(clearActiveDeck);
                    setConfirm(null);
                  }
                }}
              >
                {confirm.kind === "clear" ? tr("Wyczyść", "Clear") : tr("Nadpisz", "Overwrite")}
              </Button>
              <Button variant="ghost" onClick={() => setConfirm(null)}>
                {tr("Anuluj", "Cancel")}
              </Button>
            </div>
          </div>
        )}
      </Dialog>
    </div>
  );
}
