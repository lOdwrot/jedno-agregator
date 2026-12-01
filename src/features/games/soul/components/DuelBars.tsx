import { useState } from "react";
import { Button, Icon } from "@/ui";
import type { Opponent } from "../data/opponents";
import type { AudioPrefs } from "../audio/context";
import { canVibrate, useHaptics } from "../audio/haptics";
import { attackBlock, benchEnergyTargets, type Action } from "../engine/actions";
import { attackCost, fuelMax, previewDamage } from "../engine/combat";
import { setupTurn } from "../engine/opening";
import { charDef, nameOf, type Game } from "../engine/state";
import { OpeningBar } from "./OpeningBar";
import { tr } from "../i18n/lang";
import { LangSwitch } from "../i18n/LangSwitch";

const btn =
  "inline-flex min-h-11 min-w-11 items-center justify-center rounded-full px-2 text-lg hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-logo-yellow";

interface TopProps {
  opponent: Pick<Opponent, "emoji" | "name">;
  over: boolean;
  /** Label of the back button while the duel is on. */
  exitLabel: string;
  prefs: AudioPrefs;
  full: boolean;
  onExit: () => void;
  onToggle: (k: keyof AudioPrefs) => void;
  onFull: () => void;
  onLog: () => void;
}

export function DuelTopBar({
  opponent,
  over,
  exitLabel,
  prefs,
  full,
  onExit,
  onToggle,
  onFull,
  onLog,
}: TopProps) {
  const [haptics, setHaptics] = useHaptics();
  return (
    <div className="flex items-center gap-1 border-b border-white/10 px-2 pt-[env(safe-area-inset-top)]">
      <button
        type="button"
        className={btn}
        onClick={onExit}
        aria-label={over ? tr("Wróć do menu", "Back to the menu") : exitLabel}
      >
        <Icon name="chevronLeft" size={20} />
      </button>
      <p className="min-w-0 flex-1 truncate font-display text-sm font-extrabold">
        <span aria-hidden="true">{opponent.emoji} </span>
        {opponent.name}
      </p>
      <button
        type="button"
        className={btn}
        onClick={onLog}
        aria-label={tr("Przebieg walki i pokusy", "Battle log and temptations")}
      >
        <span aria-hidden="true">📜</span>
      </button>
      <button
        type="button"
        className={btn}
        onClick={() => onToggle("sfx")}
        aria-pressed={prefs.sfx}
        aria-label={tr("Efekty dźwiękowe", "Sound effects")}
      >
        <span aria-hidden="true">{prefs.sfx ? "🔊" : "🔇"}</span>
      </button>
      <button
        type="button"
        className={btn}
        onClick={() => onToggle("music")}
        aria-pressed={prefs.music}
        aria-label={tr("Muzyka w tle", "Background music")}
      >
        <span aria-hidden="true" className={prefs.music ? "" : "opacity-40"}>
          🎵
        </span>
      </button>
      {canVibrate() && (
        <button
          type="button"
          className={btn}
          onClick={() => setHaptics(!haptics)}
          aria-pressed={haptics}
          aria-label={tr("Wibracje", "Vibration")}
        >
          <span aria-hidden="true" className={haptics ? "" : "opacity-40"}>
            📳
          </span>
        </button>
      )}
      <LangSwitch compact className={btn} />
      <button
        type="button"
        className={btn}
        onClick={onFull}
        aria-pressed={full}
        aria-label={tr("Pełny ekran", "Full screen")}
      >
        <span aria-hidden="true">{full ? "🗗" : "⛶"}</span>
      </button>
    </div>
  );
}

function hint(g: Game): string {
  if (g.phase === "opening") return tr("Rzut monetą…", "Coin toss…");
  if (g.phase === "setup" && g.players.me.active)
    return tr("Czekaj, aż rywal wystawi postać…", "Wait for the rival to send out a character…");
  if (g.phase === "setup" && setupTurn(g) !== "me")
    return tr(
      "Rywal wygrał rzut monetą i rozstawia się pierwszy…",
      "The rival won the coin toss and sets up first…",
    );
  if (g.phase === "setup")
    return g.first === "me"
      ? tr(
          "Idziesz pierwszy — wystaw postać podstawową z ręki do walki.",
          "You go first — send a basic character from your hand to fight.",
        )
      : tr(
          "Idziesz drugi — wystaw postać podstawową z ręki do walki.",
          "You go second — send a basic character from your hand to fight.",
        );
  if (g.phase === "promote" && g.promote?.who === "me")
    return tr(
      "Twoja postać zeszła z pola — stuknij postać na ławce.",
      "Your character left the field — tap a character on the bench.",
    );
  if (g.phase === "over") return tr("Koniec pojedynku.", "The duel is over.");
  if (g.peek?.pid === "me")
    return tr(
      "Weź odkrytą kartę albo odrzuć ją i dobierz następną.",
      "Take the revealed card, or discard it and draw the next one.",
    );
  if (g.search?.pid === "me")
    return tr(
      "Wybierz 2 karty do odrzucenia i postać z talii.",
      "Choose 2 cards to discard and a character from your deck.",
    );
  if (g.phase === "promote")
    return tr("Rywal wybiera nową postać do walki…", "The rival is choosing a new character…");
  if (g.turn === "ai")
    return g.pvp
      ? tr(`${g.pvp.names.ai} wykonuje ruch…`, `${g.pvp.names.ai} is making a move…`)
      : tr("Pomioty wykonują ruch…", "The fiends are making a move…");
  if (g.turnNo === 1)
    return tr(
      "Pierwsza tura: rozstaw się (bez ataku). Przeciągaj karty z ręki na stół.",
      "First turn: set up (no attack). Drag cards from your hand onto the table.",
    );
  return tr(
    "Przeciągnij kartę na stół albo stuknij ją. Atak kończy turę.",
    "Drag a card onto the table or tap it. Attacking ends the turn.",
  );
}

export function DuelBars({
  g,
  view,
  busy,
  onAction,
  allowed = () => true,
}: {
  view: Game;
  g: Game;
  busy: boolean;
  onAction: (a: Action) => void;
  /** Moves the tutorial lets through right now (others are shown disabled). */
  allowed?: (a: Action) => boolean;
}) {
  const a = g.players.me.active;
  const myTurn = g.phase === "main" && g.turn === "me" && !busy;
  // attack waiting for the benched character that gets its energy
  const [pick, setPick] = useState<number | null>(null);
  const pickAtk = myTurn && a && pick !== null ? charDef(a).attacks[pick] : undefined;
  const targets =
    pickAtk && !attackBlock(g, "me", pickAtk) ? benchEnergyTargets(g, "me", pickAtk) : [];
  if (pick !== null && !targets.length) setPick(null);
  if (g.phase === "opening") return <OpeningBar g={g} busy={busy} onAction={onAction} />;
  if (pickAtk && targets.length)
    return (
      <div className="border-t border-white/10 px-2 pt-1.5 pb-[max(0.375rem,env(safe-area-inset-bottom))]">
        <p className="truncate text-center text-xs text-white/85" aria-live="polite">
          {pickAtk.name}:{" "}
          {tr(
            "wybierz postać na ławce, która dostanie ✨ z talii.",
            "choose the benched character that gets ✨ from the deck.",
          )}
        </p>
        <div
          className="mt-1 flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label={tr("Komu dołączyć Łaskę", "Who gets the Grace")}
        >
          {targets.map((t) => (
            <Button
              key={t.uid}
              size="sm"
              className="shrink-0"
              onClick={() => {
                setPick(null);
                onAction({ type: "attack", index: pick!, target: t.uid });
              }}
            >
              {nameOf(t)}
              <span className="font-display">
                {" "}
                · <span aria-hidden="true">✨</span>
                <span className="sr-only">{tr("Łaska", "Grace")}: </span>
                {t.energy}
              </span>
            </Button>
          ))}
          <Button
            size="sm"
            variant="outline"
            onClick={() => setPick(null)}
            className="ml-auto shrink-0 border-white/40 text-white"
          >
            {tr("Anuluj", "Cancel")}
          </Button>
        </div>
      </div>
    );
  return (
    <div className="border-t border-white/10 px-2 pt-1.5 pb-[max(0.375rem,env(safe-area-inset-bottom))]">
      <p className="truncate text-center text-xs text-white/85">{hint(busy ? view : g)}</p>
      <div
        className="mt-1 flex items-center gap-1.5"
        role="group"
        aria-label={tr("Ataki i koniec tury", "Attacks and end of turn")}
      >
        <div className="flex min-w-0 flex-1 flex-wrap gap-1.5">
          {a &&
            charDef(a).attacks.flatMap((atk, index) => {
              const block = attackBlock(g, "me", atk);
              // "fuel" attacks get one extra button per energy card that can be burned from hand
              const levels = block ? [0] : [...Array(fuelMax(g, "me", atk) + 1).keys()];
              return levels.map((fuel) => (
                <Button
                  key={`${atk.name}-${fuel}`}
                  size="sm"
                  disabled={
                    !!block ||
                    !myTurn ||
                    !allowed(fuel ? { type: "attack", index, fuel } : { type: "attack", index })
                  }
                  title={block ?? undefined}
                  aria-label={
                    fuel
                      ? tr(
                          `${atk.name}: odrzuć z ręki ${fuel} ✨ — ${previewDamage(g, "me", atk, fuel)} obrażeń`,
                          `${atk.name}: discard ${fuel} ✨ from your hand — ${previewDamage(g, "me", atk, fuel)} damage`,
                        )
                      : undefined
                  }
                  onClick={() =>
                    !fuel && benchEnergyTargets(g, "me", atk).length
                      ? setPick(index)
                      : onAction(fuel ? { type: "attack", index, fuel } : { type: "attack", index })
                  }
                  className="shrink-0"
                >
                  {fuel ? (
                    <span aria-hidden="true">+🔥{fuel}</span>
                  ) : (
                    <>
                      <span aria-hidden="true">{"✨".repeat(attackCost(g, "me", atk))}</span>{" "}
                      {atk.name}
                    </>
                  )}
                  {atk.damage > 0 && (
                    <span className="font-display">· {previewDamage(g, "me", atk, fuel)}</span>
                  )}
                </Button>
              ));
            })}
        </div>
        <Button
          size="sm"
          variant="outline"
          disabled={!myTurn || !allowed({ type: "endTurn" })}
          onClick={() => onAction({ type: "endTurn" })}
          className="shrink-0 border-white/40 text-white"
        >
          {tr("Zakończ turę", "End turn")}
        </Button>
      </div>
    </div>
  );
}
