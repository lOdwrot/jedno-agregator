import { Button } from "@/ui";
import { tr } from "../i18n/lang";

/** The leather cover of the book with the gilt title; opening it turns it like a page. */
export function TaleCover({
  title,
  replay,
  onOpen,
}: {
  title: string;
  replay: boolean;
  onOpen: () => void;
}) {
  return (
    <div className="tale-cover flex h-full min-h-[30rem] flex-col items-center justify-center gap-5 px-8 py-10 text-center sm:min-h-[34rem] sm:px-14">
      <p aria-hidden="true" className="font-serif text-3xl text-gilt">
        ✠
      </p>
      <p className="tale-cover-title font-serif text-sm tracking-[0.35em] uppercase">
        {tr("Opowieści o świętych", "Tales of the Saints")}
      </p>
      <p className="tale-cover-title font-serif text-4xl italic sm:text-5xl">
        {replay ? title : tr("Nowa opowieść o świętym!", "A new tale of a saint!")}
      </p>
      <p aria-hidden="true" className="font-serif text-2xl text-gilt">
        ❧ ✦ ☙
      </p>
      <p className="max-w-prose text-lg text-gilt-light">
        {replay
          ? tr(
              "Otwórz księgę jeszcze raz i przeżyj tę opowieść od nowa. Na końcu znów czekają trzy pytania — tym razem bez karty, bo kartę świętego masz już w kolekcji.",
              "Open the book once more and live this tale again. Three questions wait at the end again — this time without a card, because the saint's card is already in your collection.",
            )
          : tr(
              "Twoja wytrwałość otworzyła starą księgę. Na jej kartach czeka opowieść o pewnym świętym. Przeczytaj ją uważnie — na końcu są trzy pytania, a kto odpowie dobrze na wszystkie, otrzyma wyjątkową kartę, której nie ma w żadnym boosterze.",
              "Your perseverance has opened an old book. On its pages a tale of a certain saint is waiting. Read it carefully — there are three questions at the end, and whoever answers them all correctly gets a special card that isn't in any booster.",
            )}
      </p>
      <Button size="lg" onClick={onOpen}>
        {replay
          ? tr("📖 Przeżyj opowieść ponownie", "📖 Live the tale again")
          : tr("📖 Poznaj świętego", "📖 Meet the saint")}
      </Button>
    </div>
  );
}
