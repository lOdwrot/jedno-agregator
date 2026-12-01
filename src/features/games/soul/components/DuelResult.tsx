import { Button, Dialog, Icon } from "@/ui";
import type { Discoveries } from "../collection/bestiary";
import type { PackType } from "../collection/packs";
import type { Opponent } from "../data/opponents";
import { RankMeter } from "../rank/RankMeter";
import { DuelDiscoveries } from "./DuelDiscoveries";
import { tr } from "../i18n/lang";

interface Props {
  won: boolean;
  reason: string;
  souls: number;
  earned: number;
  rank: { from: number; to: number };
  /** Victory booster already opened (and added to the collection). */
  prize: PackType | null;
  opponent: Opponent;
  /** Bestiary progress made in this duel. */
  found?: Discoveries;
  /** Practice duel: nothing was earned, so no talents line and no booster button. */
  training?: boolean;
  /** A surprise waits after this screen: the menu button leads there. */
  tale?: boolean;
  onBooster: () => void;
  onMenu: () => void;
}

/** End screen: result, talents earned, the lesson of the duel and a booster invitation. */
export function DuelResult({
  won,
  reason,
  souls,
  earned,
  rank,
  prize,
  opponent,
  found,
  training = false,
  tale = false,
  onBooster,
  onMenu,
}: Props) {
  return (
    <Dialog
      open
      onClose={onMenu}
      title={
        won
          ? tr("🕊️ Dusze ocalone!", "🕊️ Souls saved!")
          : tr("🔥 Tym razem pomioty górą", "🔥 The fiends win this time")
      }
      size="sm"
    >
      <div className="flex flex-col gap-3 text-center">
        <p className="text-ink">{reason}</p>
        {!training && <RankMeter xp={rank.to} from={rank.from} />}
        {training ? (
          <p className="font-bold text-navy">
            {tr("🎯 Trening — bez nagród", "🎯 Practice — no rewards")}{" "}
            <span className="font-normal text-ink-muted">
              ({tr("ocalone dusze", "souls saved")}: {souls})
            </span>
          </p>
        ) : (
          <p className="font-bold text-navy">
            +{earned} {tr("talentów", "talents")}{" "}
            <span className="font-normal text-ink-muted">
              ({tr("ocalone dusze", "souls saved")}: {souls})
            </span>
          </p>
        )}
        {prize && (
          <p className="text-sm text-ink">
            {prize.emoji} {tr("Nagroda za zwycięstwo: booster", "Victory reward: the booster")}{" "}
            <strong>{prize.name}</strong>{" "}
            {tr("— karty są już w Twojej kolekcji.", "— the cards are already in your collection.")}
          </p>
        )}
        {found && <DuelDiscoveries found={found} />}
        <p className="rounded-card bg-accent-soft p-3 text-left text-sm text-ink">
          <strong className="text-accent-ink">{tr("Na drogę:", "Take with you:")}</strong>{" "}
          {opponent.moral}
        </p>
        {training && won && (
          <p className="text-sm text-ink-muted">
            {tr(
              "Skoro dajesz radę na treningu — zapłać wpisowe i zawalcz o talenty i booster.",
              "If you can win in practice — pay the fee and fight for talents and a booster.",
            )}
          </p>
        )}
        {!won && !training && (
          <p className="text-sm text-ink-muted">
            {tr(
              "Nie przejmuj się — święci też przegrywali bitwy. Otwórz booster, wzmocnij talię i spróbuj jeszcze raz.",
              "Don't worry — saints lost battles too. Open a booster, strengthen your deck and try again.",
            )}
          </p>
        )}
        {!training && (
          <Button size="lg" onClick={onBooster} leftIcon={<Icon name="sparkle" size={18} />}>
            {tr("Otwórz booster", "Open a booster")}
          </Button>
        )}
        {tale ? (
          <Button variant="navy" size="lg" onClick={onMenu}>
            ✨ {tr("Dalej", "Next")}
          </Button>
        ) : (
          <Button variant="ghost" onClick={onMenu}>
            {tr("Wróć do menu", "Back to the menu")}
          </Button>
        )}
      </div>
    </Dialog>
  );
}
