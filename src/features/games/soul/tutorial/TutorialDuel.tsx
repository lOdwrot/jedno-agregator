import { useCallback, useState } from "react";
import { Button, Dialog } from "@/ui";
import { DuelView } from "../components/DuelView";
import type { Game } from "../engine/state";
import { TUTORIAL_REWARD } from "../collection/profile";
import { createTutorialGame, scriptedAi } from "./game";
import { TUTORIAL_STEPS } from "./steps";
import type { TutorialScript } from "./useCoach";
import { tr } from "../i18n/lang";

const SCRIPT: TutorialScript = { steps: TUTORIAL_STEPS, aiMove: scriptedAi };
const OPPONENT = {
  emoji: "🎓",
  get name() {
    return tr("Samouczek — Chochliki z kanapy", "Tutorial — Couch Imps");
  },
};

interface Props {
  /** A won tutorial: returns the talents it brought (only the first time on this device). */
  onFinish: (won: boolean) => number;
  onAgain: () => void;
  onExit: () => void;
  /** The player's card sleeve. */
  sleeve?: string;
}

/** The tutorial duel: fixed decks, a guide for the first two souls, the last two on your own. */
export function TutorialDuel({ onFinish, onAgain, onExit, sleeve }: Props) {
  const [initial] = useState<Game>(createTutorialGame);
  const [over, setOver] = useState<{ won: boolean; reason: string; earned: number } | null>(null);
  const onOver = useCallback(
    (g: Game) => {
      const won = g.winner === "me";
      setOver({ won, reason: g.reason, earned: onFinish(won) });
    },
    [onFinish],
  );
  return (
    <DuelView
      initial={initial}
      opponent={OPPONENT}
      sleeves={{ me: sleeve }}
      tutorial={SCRIPT}
      onOver={onOver}
      exitLabel={tr(
        "Przerwij samouczek i wróć do menu",
        "Stop the tutorial and go back to the menu",
      )}
      onExit={onExit}
      result={
        over && (
          <Dialog
            open
            onClose={onExit}
            title={
              over.won
                ? tr("🎓 Samouczek ukończony!", "🎓 Tutorial completed!")
                : tr("🔥 Tym razem pomioty górą", "🔥 The fiends win this time")
            }
            size="sm"
          >
            <div className="flex flex-col gap-3 text-center">
              <p className="text-ink">{over.reason}</p>
              {over.won && over.earned > 0 && (
                <p className="font-bold text-navy">
                  +{over.earned} {tr("talentów na start", "talents to start with")}{" "}
                  <span aria-hidden="true">🪙</span>
                </p>
              )}
              {over.won && over.earned === 0 && (
                <p className="text-sm text-ink-muted">
                  {tr(
                    `Nagrodę ${TUTORIAL_REWARD} talentów dostaje się tylko za pierwsze ukończenie samouczka na tym urządzeniu.`,
                    `The ${TUTORIAL_REWARD}-talent reward is given only for the first completion of the tutorial on this device.`,
                  )}
                </p>
              )}
              <p className="rounded-card bg-accent-soft p-3 text-left text-sm text-ink">
                {over.won
                  ? tr(
                      "Znasz już wszystkie zasady. Zbuduj własną talię, otwieraj boostery i zmierz się z coraz trudniejszymi pomiotami.",
                      "Now you know all the rules. Build your own deck, open boosters and take on ever tougher fiends.",
                    )
                  : tr(
                      "Nic straconego — zagraj samouczek jeszcze raz. Pamiętaj o ławce, słabości rywala i o tym, by atakować na końcu tury.",
                      "Nothing lost — play the tutorial again. Remember the bench, the rival's weakness and attacking at the end of your turn.",
                    )}
              </p>
              {!over.won && (
                <Button onClick={onAgain}>{tr("Zagraj jeszcze raz", "Play again")}</Button>
              )}
              <Button variant={over.won ? "solid" : "ghost"} onClick={onExit}>
                {tr("Wróć do menu", "Back to the menu")}
              </Button>
            </div>
          </Dialog>
        )
      }
    />
  );
}
