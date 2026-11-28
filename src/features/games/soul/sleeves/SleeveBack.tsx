import { cn } from "@/lib/cn";
import { getSleeve, sleeveSrc } from "./catalog";

/**
 * The back of a card in a sleeve: the classic dove medallion in the sleeve's colours, or the
 * premium picture with a foil sheen that follows the card's turn (`--tilt-y`, see `.soul-sleeve-foil`).
 */
export function SleeveBack({ sleeve, className }: { sleeve?: string; className?: string }) {
  const s = getSleeve(sleeve);
  const src = sleeveSrc(s);
  if (src)
    return (
      <span
        aria-hidden="true"
        className={cn(
          "relative block overflow-hidden rounded-card bg-sleeve-frame shadow-lift",
          className,
        )}
      >
        <img src={src} alt="" draggable={false} className="size-full object-contain" />
        <span className="soul-sleeve-foil pointer-events-none absolute inset-0" />
      </span>
    );
  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative grid place-items-center rounded-card bg-gradient-to-br text-4xl shadow-lift ring-1 ring-white/30",
        s.dom.bg,
        className,
      )}
    >
      <span className="pointer-events-none absolute inset-3 rounded-lg border-2 border-logo-yellow/80" />
      <span
        className={cn(
          "grid size-16 place-items-center rounded-full ring-2 ring-logo-yellow",
          s.dom.ring,
        )}
      >
        🕊️
      </span>
    </span>
  );
}
