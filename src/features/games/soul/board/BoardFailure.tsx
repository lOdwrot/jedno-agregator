import { Button } from "@/ui";
import { tr } from "../i18n/lang";

/** Shown over the board when the Pixi canvas could not start; the card buttons still work. */
export function BoardFailure({ kind }: { kind: "load" | "gfx" }) {
  return (
    <div
      role="status"
      className="absolute inset-x-4 top-4 z-[950] flex flex-col items-start gap-2 rounded-card bg-surface p-3 text-sm text-ink shadow-card"
    >
      {kind === "load" ? (
        <>
          <p>
            {tr(
              "Nie udało się wczytać grafiki planszy — strona mogła właśnie zostać zaktualizowana. Odśwież ją, a karty wciąż możesz wybierać przyciskami (Tab).",
              "The board graphics failed to load — the page may have just been updated. Refresh it; meanwhile you can still choose cards with the buttons (Tab).",
            )}
          </p>
          <Button size="sm" onClick={() => window.location.reload()}>
            {tr("Odśwież stronę", "Refresh the page")}
          </Button>
        </>
      ) : (
        <p>
          {tr(
            "Nie udało się uruchomić grafiki planszy w tej przeglądarce. Karty wciąż możesz wybierać przyciskami (Tab).",
            "The board graphics couldn't start in this browser. You can still choose cards with the buttons (Tab).",
          )}
        </p>
      )}
    </div>
  );
}
