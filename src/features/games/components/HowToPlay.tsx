import { Icon } from "@/ui";
import type { GameInfo } from "../catalog";

/** Controls for touch screens and keyboards. */
export function HowToPlay({ game, en = false }: { game: GameInfo; en?: boolean }) {
  return (
    <section
      lang={en ? "en" : undefined}
      aria-labelledby="how-to-play"
      className="rounded-card bg-surface p-6 shadow-card"
    >
      <h2 id="how-to-play" className="font-display text-xl font-extrabold text-navy">
        {en ? "How to play?" : "Jak grać?"}
      </h2>
      <dl className="mt-3 flex flex-col gap-3">
        <div>
          <dt className="flex items-center gap-2 font-bold text-navy">
            <span aria-hidden="true">👆</span> {en ? "Phone (touch)" : "Telefon (dotyk)"}
          </dt>
          <dd className="text-ink-muted">{game.controls.touch}</dd>
        </div>
        <div>
          <dt className="flex items-center gap-2 font-bold text-navy">
            <span aria-hidden="true">⌨️</span>{" "}
            {en ? "Computer (keyboard)" : "Komputer (klawiatura)"}
          </dt>
          <dd className="text-ink-muted">{game.controls.keyboard}</dd>
        </div>
      </dl>
      <p className="mt-4 flex items-center gap-2 text-sm text-ink-muted">
        <Icon name="sparkle" size={16} />{" "}
        {en
          ? "Your card collection and deck are saved on this device."
          : game.slug === "walka-o-dusze"
            ? "Kolekcja kart i talia zapisują się na tym urządzeniu."
            : "Najlepszy wynik zapisuje się na tym urządzeniu."}
      </p>
    </section>
  );
}
