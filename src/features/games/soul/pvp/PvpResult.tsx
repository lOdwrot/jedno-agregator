import { Button, Dialog } from "@/ui";
import type { Game } from "../engine/state";
import { tr } from "../i18n/lang";

interface Props {
  /** The finished game as this screen sees it. */
  over: Game;
  rival: string;
  rematch: "asked" | "wanted" | null;
  /** Who deals the next game: this browser (WebRTC host), the rival (WebRTC guest) or the server. */
  dealer: "me" | "rival" | "server";
  onAgain: () => void;
  onLeave: () => void;
}

/** End of a two-player duel: the result and the rematch button (both stay in the room). */
export function PvpResult({ over, rival, rematch, dealer, onAgain, onLeave }: Props) {
  const won = over.winner === "me";
  return (
    <Dialog
      open
      onClose={onLeave}
      title={
        won
          ? tr("🕊️ Wygrana!", "🕊️ Victory!")
          : tr(`Tym razem lepszy był(a) ${rival}`, `${rival} was better this time`)
      }
      size="sm"
    >
      <div className="flex flex-col gap-3 text-center">
        <p className="text-ink">{over.reason}</p>
        {rematch === "wanted" && (
          <p className="font-bold text-navy" role="status">
            {tr(`${rival} chce zagrać jeszcze raz!`, `${rival} wants to play again!`)}
          </p>
        )}
        {rematch === "asked" ? (
          <p className="text-ink-muted" role="status">
            {dealer === "server"
              ? tr(
                  `Czekamy, aż ${rival} też wciśnie „Rewanż”…`,
                  `Waiting for ${rival} to press "Rematch" too…`,
                )
              : tr(
                  `Czekamy, aż ${rival} rozda nową partię…`,
                  `Waiting for ${rival} to deal a new game…`,
                )}
          </p>
        ) : (
          <Button size="lg" onClick={onAgain}>
            {dealer === "rival"
              ? tr("Poproś o rewanż", "Ask for a rematch")
              : tr("Rewanż", "Rematch")}
          </Button>
        )}
        <Button variant="ghost" onClick={onLeave}>
          {tr("Wróć do menu", "Back to the menu")}
        </Button>
      </div>
    </Dialog>
  );
}
