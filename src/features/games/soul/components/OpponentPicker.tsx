import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { Badge, Button, Icon, useMediaQuery, usePrefersReducedMotion } from "@/ui";
import { ALL_OPPONENTS, difficultyLabel, OPPONENTS, type Opponent } from "../data/opponents";
import { IdealInfo } from "../ideal/IdealInfo";
import { tr } from "../i18n/lang";

interface Props {
  beaten: string[];
  talents: number;
  problems: string[];
  onFight: (o: Opponent) => void;
  /** Practice duel (opponents with an entry fee): free, but no talents, boosters or record. */
  onTrain: (o: Opponent) => void;
  onEditDeck: () => void;
}

/** Choose who to fight — each opponent is introduced by a letter from an old demon. */
export function OpponentPicker({ beaten, talents, problems, onFight, onTrain, onEditDeck }: Props) {
  const [pick, setPick] = useState<Opponent>(OPPONENTS[0]!);
  const actionsRef = useRef<HTMLDivElement>(null);
  const scrollPending = useRef(false);
  const reduced = usePrefersReducedMotion();
  const twoColumns = useMediaQuery("(min-width: 64rem)");

  // On phones the letter pushes the fight button below the fold — after picking an opponent,
  // bring the "Stań do walki" area into view.
  useEffect(() => {
    if (!scrollPending.current) return;
    scrollPending.current = false;
    const el = actionsRef.current;
    if (!el || twoColumns) return;
    const r = el.getBoundingClientRect();
    if (r.top >= 0 && r.bottom <= window.innerHeight) return;
    el.scrollIntoView({ block: "center", behavior: reduced ? "auto" : "smooth" });
  }, [pick, reduced, twoColumns]);

  const choose = (o: Opponent) => {
    scrollPending.current = true;
    setPick(o);
  };
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,20rem)_1fr]">
      <ul className="flex flex-col gap-3" aria-label={tr("Przeciwnicy", "Opponents")}>
        {ALL_OPPONENTS.map((o) => (
          <li key={o.id}>
            <button
              type="button"
              aria-pressed={pick.id === o.id}
              onClick={() => choose(o)}
              className={cn(
                "flex w-full items-center gap-3 rounded-card bg-surface p-3 text-left shadow-card transition-shadow",
                pick.id === o.id ? "ring-2 ring-accent" : "hover:shadow-lift",
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "grid size-12 shrink-0 place-items-center rounded-full text-2xl",
                  o.theme === "infernal"
                    ? "bg-hell-950 ring-2 ring-ember"
                    : o.adaptive
                      ? "bg-navy ring-2 ring-logo-yellow"
                      : "bg-navy",
                )}
              >
                {o.emoji}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-display font-extrabold text-navy">{o.name}</span>
                <span className="mt-1 flex flex-wrap gap-1">
                  <Badge
                    tone={
                      o.difficulty === "łatwy"
                        ? "neutral"
                        : o.difficulty === "średni"
                          ? "accent"
                          : o.difficulty === "trudny"
                            ? "danger"
                            : o.adaptive
                              ? "navy"
                              : "dangerSolid"
                    }
                  >
                    {o.adaptive
                      ? `🧪 ${difficultyLabel(o.difficulty)}`
                      : difficultyLabel(o.difficulty)}
                  </Badge>
                  <Badge>
                    {tr(`wygrana: ${o.reward.win} talentów`, `win: ${o.reward.win} talents`)}
                  </Badge>
                  {o.fee ? (
                    <Badge tone="accentSolid">{tr(`🪙 wpisowe ${o.fee}`, `🪙 fee ${o.fee}`)}</Badge>
                  ) : null}
                  {o.prize && (
                    <Badge tone="accent">
                      {o.adaptive
                        ? tr("🎁 + losowy booster", "🎁 + random booster")
                        : "🎁 + booster"}
                    </Badge>
                  )}
                  {o.adaptive && <Badge>{tr("bez wpisowego", "no fee")}</Badge>}
                  {o.extraDraw ? (
                    <Badge tone="danger">
                      {tr(
                        `🃏 dobiera ${1 + o.extraDraw} karty na turę`,
                        `🃏 draws ${1 + o.extraDraw} cards a turn`,
                      )}
                    </Badge>
                  ) : null}
                  {beaten.includes(o.id) && (
                    <Badge tone="navy">{tr("pokonani ✓", "beaten ✓")}</Badge>
                  )}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <article
        aria-labelledby="soul-letter"
        className="rounded-card bg-surface-muted p-5 shadow-card sm:p-6"
      >
        <p className="text-xs font-bold tracking-wide text-ink-muted uppercase">
          {tr("Przechwycony list z dołu", "A letter intercepted from below")}
        </p>
        <h3 id="soul-letter" className="mt-1 font-serif text-2xl text-navy italic">
          {pick.letter.greeting}
        </h3>
        {pick.letter.body.map((p) => (
          <p key={p.slice(0, 24)} className="mt-3 font-serif text-lg leading-snug text-ink">
            {p}
          </p>
        ))}
        <p className="mt-3 text-right font-serif text-lg text-ink italic">
          {pick.letter.signature}
        </p>
        {pick.adaptive && <IdealInfo />}
        <p className="mt-4 text-sm text-ink-muted">
          {tr(
            `Przegrana też coś daje: ${pick.reward.loss} talentów + 10 za każdą ocaloną duszę. Po każdym pojedynku możesz otworzyć jeden booster.`,
            `A defeat pays too: ${pick.reward.loss} talents + 10 for every soul saved. After every duel you can open one booster.`,
          )}
        </p>
        {pick.fee ? (
          <div className="mt-4 flex items-center gap-3 rounded-card border-2 border-accent bg-accent-soft p-3 text-ink">
            <span aria-hidden="true" className="text-3xl">
              🪙
            </span>
            <p className="text-sm">
              <strong className="block font-display text-lg text-navy">
                {tr(`Wpisowe: ${pick.fee} talentów`, `Entry fee: ${pick.fee} talents`)}
              </strong>
              {tr(
                `Płatne przy wyzwaniu, nie wraca po porażce. Masz ${talents} → po opłacie ${Math.max(0, talents - pick.fee)}. Za zwycięstwo — oprócz talentów — darmowy booster (szanse w sekcji „Boostery za zwycięstwo” poniżej).`,
                `Paid when you challenge, not returned after a defeat. You have ${talents} → after paying ${Math.max(0, talents - pick.fee)}. A victory brings — besides talents — a free booster (odds in the “Boosters for a victory” section below).`,
              )}
            </p>
          </div>
        ) : null}
        <div ref={actionsRef} className="scroll-mt-24">
          {problems.length > 0 ? (
            <div className="mt-4 rounded-card bg-danger/12 p-3 text-sm text-danger">
              {problems.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <Button variant="link" className="mt-1" onClick={onEditDeck}>
                {tr("Popraw talię", "Fix the deck")}
              </Button>
            </div>
          ) : (
            <>
              {talents < (pick.fee ?? 0) ? (
                <p className="mt-4 rounded-card bg-danger/12 p-3 text-sm text-danger">
                  {tr(
                    `Brakuje ${(pick.fee ?? 0) - talents} talentów na wpisowe. Pokonaj łatwiejszych przeciwników, żeby je zebrać — albo najpierw potrenuj.`,
                    `You need ${(pick.fee ?? 0) - talents} more talents for the fee. Beat easier opponents to collect them — or practise first.`,
                  )}
                </p>
              ) : null}
              <div className="mt-4 flex flex-wrap gap-3">
                {talents >= (pick.fee ?? 0) && (
                  <Button
                    size="lg"
                    onClick={() => onFight(pick)}
                    leftIcon={<Icon name="play" size={18} />}
                  >
                    {pick.fee
                      ? tr(`Stań do walki (−${pick.fee} talentów)`, `Fight (−${pick.fee} talents)`)
                      : pick.adaptive
                        ? tr("Złóż talię i walcz", "Build the deck and fight")
                        : tr("Stań do walki", "Fight")}
                  </Button>
                )}
                {pick.fee ? (
                  <Button size="lg" variant="outline" onClick={() => onTrain(pick)}>
                    {tr("🎯 Trenuj (za darmo)", "🎯 Practise (free)")}
                  </Button>
                ) : null}
              </div>
              {pick.fee ? (
                <p className="mt-2 text-sm text-ink-muted">
                  {tr(
                    "Trening: bez wpisowego, ale też bez talentów, boostera i wpisu do statystyk — tylko nauka gry przeciw tej talii.",
                    "Practice: no fee, but also no talents, booster or record — just learning to play against this deck.",
                  )}
                </p>
              ) : null}
            </>
          )}
        </div>
      </article>
    </div>
  );
}
