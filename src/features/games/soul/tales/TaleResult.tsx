import { Button } from "@/ui";
import { getCard } from "../data/cards";
import type { QuizQuestion } from "./stories";
import { TaleCardWon } from "./TaleCardWon";
import { tr } from "../i18n/lang";

/**
 * Quiz result. All right + `reward`: "Zdobyto kartę!" with a big close-up of the saint's card.
 * All right on a replay (the card can be won only once): praise, no card. A wrong answer: a
 * "Niestety…" screen naming the missed questions, with another try.
 */
export function TaleResult({
  cardId,
  quiz,
  picks,
  reward,
  onReread,
  onRetry,
  onClose,
}: {
  cardId: string;
  quiz: readonly QuizQuestion[];
  picks: readonly number[];
  /** The card is won now (first time all answers are right, not a replay). */
  reward: boolean;
  onReread: () => void;
  onRetry: () => void;
  onClose: () => void;
}) {
  const wrong = quiz.flatMap((q, i) => (picks[i] === q.answer ? [] : [i]));
  const total = quiz.length;
  if (!wrong.length && reward) return <TaleCardWon cardId={cardId} onClose={onClose} />;

  if (!wrong.length)
    return (
      <div className="tale-scroll flex flex-col items-center gap-4 text-center sm:px-8">
        <span aria-hidden="true" className="text-7xl">
          🌟
        </span>
        <p className="font-serif text-3xl text-sepia" aria-live="polite">
          {tr("Brawo! Wszystkie odpowiedzi dobre", "Well done! All answers right")} ({total} /{" "}
          {total})
        </p>
        <p className="max-w-prose text-lg text-sepia">
          {tr(
            "Pięknie pamiętasz tę opowieść. Kartę",
            "You remember this tale beautifully. The card",
          )}{" "}
          <strong>{getCard(cardId).name}</strong>{" "}
          {tr(
            "masz już w swojej kolekcji — każdą kartę z opowieści można zdobyć tylko raz.",
            "is already in your collection — every card from a tale can be won only once.",
          )}
        </p>
        <Button size="lg" onClick={onClose}>
          {tr("Zamknij księgę", "Close the book")}
        </Button>
      </div>
    );

  return (
    <div className="tale-scroll flex flex-col items-center gap-4 text-center sm:px-8">
      <span aria-hidden="true" className="animate-[game-pop-in_0.5s_ease-out_both] text-7xl">
        😔
      </span>
      <div aria-live="polite">
        <p className="font-serif text-4xl text-sepia italic">{tr("Niestety…", "Oh dear…")}</p>
        <p className="mt-1 text-lg font-bold text-sepia">
          {wrong.length === 1
            ? tr("Jedna odpowiedź jest błędna.", "One answer is wrong.")
            : tr(
                `Błędne odpowiedzi: ${wrong.length} z ${total}.`,
                `Wrong answers: ${wrong.length} of ${total}.`,
              )}
        </p>
        <p className="text-sepia-muted">
          {tr("Poprawne", "Correct")}: {total - wrong.length} / {total}
        </p>
      </div>
      <ul className="flex w-full max-w-prose flex-col gap-2 text-left">
        {wrong.map((i) => (
          <li
            key={i}
            className="rounded-card border-2 border-parchment-edge/50 bg-parchment-light/70 px-4 py-3 text-sepia"
          >
            <span className="block text-sm font-bold tracking-wide text-sepia-muted uppercase">
              ✗ {tr("Pytanie", "Question")} {i + 1}
            </span>
            {quiz[i]!.q}
          </li>
        ))}
      </ul>
      <p className="max-w-prose text-lg text-sepia">
        {reward
          ? tr(
              "Spróbuj jeszcze raz! Karta świętego czeka na tego, kto odpowie dobrze na wszystkie pytania.",
              "Try again! The saint's card awaits whoever answers all the questions correctly.",
            )
          : tr("Spróbuj jeszcze raz — na pewno się uda!", "Try again — you'll surely make it!")}
      </p>
      <div className="flex flex-wrap justify-center gap-2">
        <Button size="lg" onClick={onRetry}>
          {tr("Spróbuj jeszcze raz", "Try again")}
        </Button>
        <Button size="lg" variant="outline" onClick={onReread}>
          {tr("Przeczytaj opowieść ponownie", "Read the tale again")}
        </Button>
      </div>
      <Button variant="ghost" onClick={onClose}>
        {tr("Później", "Later")}
      </Button>
    </div>
  );
}
