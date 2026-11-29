import { useEffect, useState } from "react";
import { AnimatePresence, motion, type Variants } from "motion/react";
import { usePrefersReducedMotion } from "@/ui";
import { cn } from "@/lib/cn";
import { preloadArt } from "../data/art";
import type { Swap, SwapDir } from "./swapNav";
import type { Finish } from "../data/types";
import { TiltCard } from "./TiltCard";

/**
 * The old card is flung away like a tossed card — spinning, turning edge-on and shrinking
 * into the distance — while the new one is dealt in from the other side: it swoops up from
 * below, turns to face you and lands with a springy overshoot, a ring of light and sparks.
 * Only transform/opacity; under reduced motion it is a plain cross-fade.
 */
const card: Variants = {
  enter: ({ dir: d, quick }: Swap) =>
    quick
      ? { x: `${d * 30}%`, y: 0, rotate: 0, rotateY: 0, scale: 0.92, opacity: 0 }
      : {
          x: `${d * 95}%`,
          y: "22%",
          rotate: d * 32,
          rotateY: d * -70,
          scale: 0.45,
          opacity: 0,
        },
  center: {
    x: 0,
    y: 0,
    rotate: 0,
    rotateY: 0,
    scale: 1,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 210,
      damping: 17,
      mass: 0.9,
      delay: 0.08,
      opacity: { duration: 0.2, delay: 0.08 },
    },
  },
  exit: ({ dir: d, quick }: Swap) =>
    quick
      ? { opacity: 0, transition: { duration: 0 } }
      : {
          x: `${d * -120}%`,
          y: "-14%",
          rotate: d * -38,
          rotateY: d * 75,
          scale: 0.55,
          opacity: 0,
          transition: { duration: 0.42, ease: [0.55, 0, 0.8, 0.3] },
        },
};

const SPARKS = 10;

export function CardSwap({
  cardId,
  finish,
  sleeve,
  swap,
  showLesson,
  preload = [],
  className,
}: {
  cardId: string;
  finish: Finish;
  sleeve?: string;
  swap: Swap;
  /** Demon cards: the "how it tempts / how to resist" lesson on the face. */
  showLesson?: boolean;
  /** Cards one may flip to next (nearest first): their pictures are loaded ahead. */
  preload?: readonly string[];
  className?: string;
}) {
  const reduced = usePrefersReducedMotion();
  // no fireworks for the card the dialog opened with, only for the ones flipped to
  const [first] = useState(cardId);
  const key = preload.join(" ");
  useEffect(() => {
    for (const id of key.split(" ")) if (id) preloadArt(id);
  }, [key]);
  return (
    // overflow-y-clip: the card flying in from below (spinning in perspective) must not grow the
    // sheet's scroll area — a scrollbar flashed for a few frames and the header above blinked
    <div className={cn("relative min-h-0 overflow-y-clip", className)}>
      <AnimatePresence initial={false} custom={swap}>
        <motion.div
          key={cardId}
          custom={swap}
          variants={card}
          initial="enter"
          animate="center"
          exit="exit"
          style={{ transformPerspective: 1100 }}
          className="absolute inset-0 flex flex-col"
        >
          {/* no key on the print: switching it keeps the same card (and its decoded pictures) —
              remounting it blanked the pictures for a frame and the screen flashed (Android Chrome) */}
          <TiltCard cardId={cardId} finish={finish} sleeve={sleeve} showLesson={showLesson} fit />
        </motion.div>
      </AnimatePresence>
      {!reduced && !swap.quick && cardId !== first && <Arrival key={cardId} dir={swap.dir} />}
    </div>
  );
}

/** Light that sweeps across with the swap, then a ring and sparks where the new card lands. */
function Arrival({ dir }: { dir: SwapDir }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.span
        className="absolute inset-y-0 left-1/2 w-1/3 -translate-x-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/70 to-transparent"
        initial={{ x: `${dir * 220}%`, opacity: 0 }}
        animate={{ x: `${dir * -220}%`, opacity: [0, 1, 0] }}
        transition={{ duration: 0.55, ease: "easeInOut" }}
      />
      <span className="absolute top-1/2 left-1/2 size-0">
        <motion.span
          className="absolute -top-32 -left-32 size-64 rounded-full border-4 border-accent/60"
          initial={{ scale: 0.3, opacity: 0 }}
          animate={{ scale: [0.3, 1.5], opacity: [0, 0.9, 0] }}
          transition={{ duration: 0.6, delay: 0.32, ease: "easeOut" }}
        />
        {Array.from({ length: SPARKS }, (_, i) => {
          const a = (i / SPARKS) * Math.PI * 2 + dir * 0.3;
          const r = 140 + (i % 3) * 40;
          return (
            <motion.span
              key={i}
              className={cn(
                "absolute -top-1.5 -left-1.5 size-3 rounded-full",
                i % 2 ? "bg-logo-yellow" : "bg-white shadow-card",
              )}
              initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
              animate={{
                x: Math.cos(a) * r,
                y: Math.sin(a) * r,
                scale: [0, 1.2, 0],
                opacity: [0, 1, 0],
              }}
              transition={{ duration: 0.7, delay: 0.34 + (i % 4) * 0.03, ease: "easeOut" }}
            />
          );
        })}
      </span>
    </div>
  );
}
