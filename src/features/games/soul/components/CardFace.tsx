import { cn } from "@/lib/cn";
import { getCard } from "../data/cards";
import {
  ELEMENT_INFO,
  ENERGY_LABEL,
  FINISH_BONUS,
  FINISH_LABEL,
  RARITY_LABEL,
  RARITY_SYMBOL,
  type CardDef,
  type Finish,
} from "../data/types";
import { CardArt } from "./CardArt";
import { CardTypeIcon } from "./CardTypeIcon";
import { cardTypeBadge } from "../data/cardType";
import { ELEMENT_ART, FINISH_FRAME } from "./styles";
import { PrestigeLayers } from "./PrestigeLayers";
import { HoloFrame } from "./HoloFrame";
import { PopeInfoButton } from "../popes/PopeInfoButton";
import { cardNumberLabel } from "../data/numbers";
import { artLayers } from "../data/art";
import { tr } from "../i18n/lang";

/** Header line: the type badge label, plus the supporter rule. */
const kindLine = (c: CardDef) =>
  c.kind === "supporter"
    ? tr("Pomocnik (1 na turę)", "Supporter (1 per turn)")
    : cardTypeBadge(c).label;

/** Round picture of the card this one evolves from, in the corner of the art. */
function EvolvesFromThumb({ cardId, dark }: { cardId: string; dark: boolean }) {
  return (
    <span className="absolute top-2 right-2">
      <span
        className={cn(
          "relative grid size-12 place-items-center overflow-hidden rounded-full shadow-card ring-3",
          dark ? "bg-navy-600 ring-logo-red" : "bg-surface ring-logo-yellow",
        )}
      >
        <CardArt cardId={cardId} emojiClass="text-2xl" />
      </span>
      <span className="absolute -bottom-1 -left-1 grid size-5 place-items-center rounded-full bg-navy text-xs font-extrabold text-white ring-2 ring-surface">
        ↑
      </span>
    </span>
  );
}

/** Full face of a card: art, HP, attacks, weakness, retreat, rarity and print finish. */
export function CardFace({
  cardId,
  finish = "plain",
  active = false,
  className,
  showLesson = false,
  stories = true,
  depth = false,
}: {
  cardId: string;
  finish?: Finish;
  /** Stained prints sparkle while active (also on hover / focus). */
  active?: boolean;
  className?: string;
  showLesson?: boolean;
  /** Pope cards get an "i Historia" button with the pope's story. */
  stories?: boolean;
  /** Album viewer: the picture splits into layers that move with the tilt (see `CardArt`). */
  depth?: boolean;
}) {
  const c = getCard(cardId);
  const dark = c.side === "demons";
  const bonus = FINISH_BONUS[finish];
  const energy = ENERGY_LABEL[c.side];
  const art =
    c.kind === "character" ? ELEMENT_ART[c.element] : dark ? ELEMENT_ART.pycha : ELEMENT_ART.slowo;
  const muted = dark ? "text-white/80" : "text-ink-muted";
  const no = cardNumberLabel(cardId);
  // only drawn pictures get the 3D layers; real photos (popes, saints, places) stay flat
  const layered = depth && artLayers(cardId) !== null;

  return (
    <div
      className={cn(
        "soul-card relative rounded-card shadow-lift",
        // the album's 3D view: figures may step out of the card (the foil layers clip themselves)
        !layered && "overflow-hidden",
        FINISH_FRAME[finish],
        className,
      )}
      data-active={active || undefined}
    >
      {finish === "stained" && <HoloFrame />}
      <article
        className={cn(
          "relative isolate flex h-full flex-col gap-2 rounded-[0.8rem] p-3",
          dark ? "bg-navy text-white" : "bg-surface text-ink",
        )}
        aria-label={`${tr("Karta", "Card")}: ${c.name}`}
      >
        <PrestigeLayers finish={finish} dark={dark} />
        <header className="flex items-start justify-between gap-2">
          <CardTypeIcon cardId={cardId} className="-mt-0.5 -ml-0.5" />
          <div className="min-w-0 flex-1">
            <p className={cn("text-xs font-bold tracking-wide uppercase", muted)}>
              {kindLine(c)}
              {c.kind === "character" &&
                c.evolvesFrom &&
                ` · ${tr("rozwój z", "evolves from")}: ${getCard(c.evolvesFrom).name}`}
            </p>
            <h3
              className={cn(
                "font-display text-lg leading-tight font-extrabold",
                dark ? "text-white" : "text-navy",
              )}
            >
              {c.name}
            </h3>
            {c.kind === "character" && c.subtitle && (
              <p className={cn("text-xs italic", muted)}>{c.subtitle}</p>
            )}
          </div>
          {c.kind === "character" && (
            <p className="shrink-0 text-right font-display text-lg font-extrabold">
              <span className="sr-only">{tr("Wytrwałość", "Endurance")} </span>
              {c.hp + bonus.hp}
              <span aria-hidden="true" className="text-sm">
                {" "}
                ♥
              </span>
            </p>
          )}
        </header>

        <div className={cn("relative", layered && "z-10")}>
          <div
            aria-hidden="true"
            className={cn(
              "relative grid place-items-center rounded-xl bg-gradient-to-br",
              // the 3D view (TiltCard) shows a bigger picture: a taller frame, less of it cropped
              depth ? "soul-art-tall h-44" : "h-32",
              // the album's 3D view lets the figure step out of the frame (CardArt clips the backdrop)
              !layered && "overflow-hidden",
              art,
            )}
          >
            <CardArt cardId={cardId} emojiClass="text-6xl" depth={depth} />
            {finish !== "plain" && !layered && <span className="soul-shine absolute inset-0" />}
            {c.kind === "character" && c.evolvesFrom && (
              <EvolvesFromThumb cardId={c.evolvesFrom} dark={dark} />
            )}
          </div>
          {stories && <PopeInfoButton cardId={cardId} className="absolute right-2 bottom-2" />}
        </div>

        {c.kind === "character" ? (
          <>
            <p className={cn("text-xs font-bold", muted)}>
              {ELEMENT_INFO[c.element].emoji} {ELEMENT_INFO[c.element].label}
              {c.weakness &&
                ` · ${tr("słabość", "weakness")}: ${ELEMENT_INFO[c.weakness].emoji} ${ELEMENT_INFO[c.weakness].label} ×2`}
            </p>
            {c.ability && (
              <p className="rounded-lg bg-accent-soft p-2 text-sm text-ink">
                <strong className="text-accent-ink">
                  {tr("Moc", "Power")}: {c.ability.name}.
                </strong>{" "}
                {c.ability.text}
              </p>
            )}
            <ul className="flex flex-col gap-1.5">
              {c.attacks.map((a) => (
                <li
                  key={a.name}
                  className={cn(
                    "rounded-lg p-2 text-sm",
                    dark ? "bg-white/10" : "bg-surface-muted",
                  )}
                >
                  <p className="flex items-center justify-between gap-2 font-bold">
                    <span>
                      <span aria-label={`${tr("koszt", "cost")} ${a.cost} ${energy.name}`}>
                        {energy.emoji.repeat(a.cost)}
                      </span>{" "}
                      {a.name}
                    </span>
                    {a.damage > 0 && (
                      <span className="font-display text-base">{a.damage + bonus.damage}</span>
                    )}
                  </p>
                  {a.text && <p className={cn("text-xs", muted)}>{a.text}</p>}
                </li>
              ))}
            </ul>
            <p className={cn("text-xs", muted)}>
              {tr("Wycofanie", "Retreat")}:{" "}
              {c.retreat ? energy.emoji.repeat(c.retreat) : tr("bez kosztu", "free")} ·{" "}
              {c.souls === 2
                ? tr("pokonana daje 2 dusze", "knocked out gives 2 souls")
                : tr("pokonana daje 1 duszę", "knocked out gives 1 soul")}
            </p>
          </>
        ) : (
          <p className="text-sm">{c.text}</p>
        )}

        <p className={cn("text-xs italic", muted)}>{tr(`„${c.flavor}”`, `“${c.flavor}”`)}</p>
        {showLesson && "lesson" in c && c.lesson && (
          <div className="flex flex-col gap-1 rounded-lg bg-white/10 p-2 text-xs">
            <p>
              <strong className="text-logo-yellow">{tr("Jak kusi:", "How it tempts:")}</strong>{" "}
              {c.lesson.tempts}
            </p>
            <p>
              <strong className="text-logo-yellow">
                {tr("Jak się bronić:", "How to resist:")}
              </strong>{" "}
              {c.lesson.defend}
            </p>
          </div>
        )}
        <footer
          className={cn(
            "mt-auto flex flex-wrap items-center justify-between gap-x-2 text-xs font-bold",
            muted,
          )}
        >
          <span>
            {no && (
              <span className="tabular-nums">
                <span className="sr-only">{tr("Numer", "Number")} </span>
                {no} ·{" "}
              </span>
            )}
            <span aria-hidden="true">{RARITY_SYMBOL[c.rarity]} </span>
            {RARITY_LABEL[c.rarity]}
          </span>
          <span>
            {finish === "gilded" ? "✦ " : finish === "stained" ? "❖ " : ""}
            {FINISH_LABEL[finish]}
            {(bonus.hp > 0 || bonus.damage > 0) && c.kind === "character" && (
              <>
                {" "}
                (+{bonus.hp} ♥{bonus.damage ? `, +${bonus.damage} ${tr("obr.", "dmg")}` : ""})
              </>
            )}
          </span>
        </footer>
      </article>
    </div>
  );
}
