import { useState } from "react";
import { Button, Dialog, useToast } from "@/ui";
import { cn } from "@/lib/cn";
import { COLLECTIBLE, DECK_SIZE, getCard, MAX_COPIES } from "../data/cards";
import { groupDeckKeys } from "../collection/deckGroups";
import { activeDeckName } from "../collection/decks";
import {
  deckProblems,
  deckSize,
  donateSpares,
  owned,
  parseKey,
  setEnergy,
  spares,
  type CardKey,
  type Profile,
} from "../collection/profile";
import { TiltCard } from "../album/TiltCard";
import { activeSleeve } from "../sleeves/shop";
import { DeckRow } from "./DeckRow";
import { DeckSlotTools } from "./DeckSlotTools";
import { DeckSwitcher } from "./DeckSwitcher";
import { isNextStage, STAGE_PAD, stageOf } from "./deckStages";
import { tr } from "../i18n/lang";

/** Edit the active 50-card deck (one of several slots) from the owned collection (max 3 copies of a card). */
export function DeckBuilder({
  profile,
  update,
}: {
  profile: Profile;
  update: (fn: (p: Profile) => Profile) => void;
}) {
  const [preview, setPreview] = useState<CardKey | null>(null);
  const { toast } = useToast();
  const keys = (Object.keys(profile.collection) as CardKey[]).filter((k) => owned(profile, k) > 0);
  const groups = groupDeckKeys(keys);
  const problems = deckProblems(profile);
  const distinct = new Set(keys.map((k) => parseKey(k).cardId)).size;
  const extra = spares(profile);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-4 rounded-card bg-surface p-4 shadow-card">
        <DeckSwitcher profile={profile} update={update} />
        <DeckSlotTools profile={profile} update={update} />
      </div>
      <div className="flex flex-wrap items-center gap-3 rounded-card bg-surface p-4 shadow-card">
        <p className="font-display text-lg font-extrabold text-navy">
          {activeDeckName(profile)}: {deckSize(profile)} / {DECK_SIZE}
        </p>
        <p className="text-sm text-ink-muted sm:ml-auto">
          {tr(
            `Kolekcja: ${distinct} / ${COLLECTIBLE.length} różnych kart`,
            `Collection: ${distinct} / ${COLLECTIBLE.length} different cards`,
          )}
        </p>
      </div>
      {deckSize(profile) >= DECK_SIZE && (
        <p className="text-sm text-ink-muted">
          {tr(
            "Talia jest pełna — żeby dodać nową kartę, najpierw usuń inną albo jedną Łaskę (−1).",
            "The deck is full — to add a new card, first remove another one or one Grace (−1).",
          )}
        </p>
      )}
      {problems.length > 0 && (
        <ul className="rounded-card bg-danger/12 p-3 text-sm text-danger" aria-live="polite">
          {problems.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      )}

      <section aria-labelledby="deck-group-energy" className="flex flex-col gap-2">
        <h3 id="deck-group-energy" className="font-display text-lg font-extrabold text-navy">
          {tr("Łaska", "Grace")}
        </h3>
        <div className="flex items-center gap-3 self-start rounded-card bg-surface p-2 shadow-card">
          <div
            className="flex items-center gap-1"
            role="group"
            aria-label={tr("Liczba kart Łaski w talii", "Number of Grace cards in the deck")}
          >
            <Button
              size="sm"
              variant="ghost"
              onClick={() => update((p) => setEnergy(p, p.energy - 1))}
              disabled={profile.energy === 0}
              aria-label={tr("Usuń 1 Łaskę", "Remove 1 Grace")}
            >
              −1
            </Button>
            <span className="min-w-24 text-center font-bold text-navy">
              ✨ {tr("Łaska", "Grace")} × {profile.energy}
            </span>
            <Button
              size="sm"
              variant="soft"
              onClick={() => update((p) => setEnergy(p, p.energy + 1))}
              disabled={deckSize(profile) >= DECK_SIZE}
              aria-label={tr("Dodaj 1 Łaskę", "Add 1 Grace")}
            >
              +1
            </Button>
          </div>
        </div>
      </section>

      {groups.map((g) => (
        <section key={g.id} aria-labelledby={`deck-group-${g.id}`} className="flex flex-col gap-2">
          <h3 id={`deck-group-${g.id}`} className="font-display text-lg font-extrabold text-navy">
            {g.label}{" "}
            <span className="text-sm font-bold text-ink-muted">
              ({g.stacks.reduce((n, s) => n + s.length, 0)})
            </span>
          </h3>
          <ul className="grid grid-cols-1 items-start gap-2 sm:grid-cols-2">
            {g.stacks.map((stack) => (
              <li key={stack[0]} className="min-w-0 rounded-card bg-surface shadow-card">
                {stack.length === 1 ? (
                  <DeckRow
                    cardKey={stack[0]!}
                    profile={profile}
                    update={update}
                    onPreview={setPreview}
                  />
                ) : (
                  <ol
                    aria-label={`${tr("Linia ewolucji", "Evolution line")}: ${getCard(parseKey(stack[0]!).cardId).name}`}
                  >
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
                        <DeckRow
                          cardKey={k}
                          profile={profile}
                          update={update}
                          onPreview={setPreview}
                          className={STAGE_PAD[stageOf(stack, i)]}
                        />
                      </li>
                    ))}
                  </ol>
                )}
              </li>
            ))}
          </ul>
        </section>
      ))}
      <p className="text-sm text-ink-muted">
        {tr(
          `W talii możesz mieć najwyżej ${MAX_COPIES} egzemplarze tej samej karty (dowolnej wersji). Łaska jest bez limitu.`,
          `A deck can hold at most ${MAX_COPIES} copies of the same card (any print). Grace has no limit.`,
        )}
      </p>
      {extra.length > 0 && (
        <Button
          variant="outline"
          className="self-start"
          onClick={() => {
            const { profile: next, gained } = donateSpares(profile);
            update(() => next);
            toast(
              tr(
                `Bóg zapłać! +${gained} talentów za ofiarę.`,
                `God bless you! +${gained} talents for the offering.`,
              ),
              { tone: "success" },
            );
          }}
        >
          {tr("Oddaj nadmiarowe karty na tacę", "Give spare cards to the collection plate")} (
          {extra.reduce((s, x) => s + x.extra, 0)})
        </Button>
      )}

      <Dialog
        open={!!preview}
        onClose={() => setPreview(null)}
        title={tr("Podgląd karty", "Card preview")}
        hideTitle
        size="sm"
      >
        {preview && (
          <TiltCard
            className="mt-10"
            cardId={parseKey(preview).cardId}
            finish={parseKey(preview).finish}
            sleeve={activeSleeve(profile)}
          />
        )}
      </Dialog>
    </div>
  );
}
