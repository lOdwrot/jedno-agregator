import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { usePrefersReducedMotion } from "@/ui";
import { cn } from "@/lib/cn";
import { getCard } from "../data/cards";
import type { Finish } from "../data/types";
import { CardBack } from "../components/CardBack";
import { CardFace } from "../components/CardFace";
import { SleeveBack } from "../sleeves/SleeveBack";
import { PopeInfoButton } from "../popes/PopeInfoButton";
import { drawParticles } from "./drawParticles";
import { EMISSION, emit, stepParticles, type Particle } from "./glassParticles";
import { atRest, clampTilt, clampTurn, flip, release, rest, settle, type Spin } from "./spring";
import { tr } from "../i18n/lang";

/** Perspective of the stage (px) — the particles are projected with the same one. */
const PERSPECTIVE = 900;
const DRAG_Y = 0.45;
const DRAG_X = 0.35;

const face = (ay: number) => (((Math.round(ay / 180) % 2) + 2) % 2 === 0 ? "front" : "back");

/** Width of the card's own layout (max-w-sm); `fit` scales it up from there. */
const CARD_W = 384;
/** Share of the stage a fitted card may fill (the rest is room where figures step out). */
const FIT_W = 0.98;
const FIT_H = 0.94;
/** A fitted card sits at the top of its stage (right under the controls above), this far down (px). */
const FIT_TOP = 8;
const MAX_FIT = 2.4;
/**
 * `fit`: every card gets the same height (the tallest face of its kind, measured at CARD_W),
 * so flipping through the album keeps one card size and one scale. Faces with the demons'
 * lesson are longer. Keep in sync with the `min-h-[…]` classes below (Tailwind needs literals).
 */
const FIT_CARD_H = 634;
const FIT_LESSON_H = 730;

/**
 * A card you turn with a finger (or the mouse / arrow keys), like holding it in your hand:
 * spin around the vertical axis (the back shows the dove; one turn goes at most a full circle),
 * a limited tilt, a light glare that follows the angle, and a spring back to rest. Gilded prints shed gold dust and stained
 * prints fling glass shards and sparkles into 3D space — the faster the turn, the more.
 */
export function TiltCard({
  cardId,
  finish,
  showLesson = false,
  fit = false,
  sleeve,
  className,
}: {
  cardId: string;
  finish: Finish;
  /** Demon cards: the "how it tempts / how to resist" lesson on the face. */
  showLesson?: boolean;
  /** Fill the parent (which must have a height) and scale the card up to the space. */
  fit?: boolean;
  /** The player's sleeve on the back; none = the booster's plain back. */
  sleeve?: string;
  className?: string;
}) {
  const reduced = usePrefersReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLSpanElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const spin = useRef<Spin>(rest());
  const fixedH = showLesson ? FIT_LESSON_H : FIT_CARD_H;
  const [scale, setScale] = useState<number | null>(() =>
    // hidden until measured (no ResizeObserver, e.g. jsdom: shown as is)
    fit && typeof ResizeObserver !== "undefined" ? null : 1,
  );
  const scaleRef = useRef(1);
  /** `fit`: the card's unscaled height, so its scaled box takes exactly the space it shows in. */
  const [fitH, setFitH] = useState(fixedH);
  const drag = useRef<{ id: number; x: number; y: number; t: number } | null>(null);
  const wake = useRef<() => void>(() => {});
  const [side, setSide] = useState<"front" | "back">("front");
  const sparkly = !reduced && EMISSION[finish] !== null;

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    let prev = { ax: spin.current.ax, ay: spin.current.ay };
    let parts: Particle[] = [];
    let carry = 0;

    const paint = () => {
      const { ax, ay } = spin.current;
      const el = cardRef.current;
      if (el) {
        el.style.transform = `rotateX(${ax}deg) rotateY(${ay}deg)`;
        // parallax of the picture's layers: the figure stands in front of the backdrop
        el.style.setProperty("--tilt-y", Math.sin((ay * Math.PI) / 180).toFixed(4));
        el.style.setProperty("--tilt-x", Math.sin((ax * Math.PI) / 180).toFixed(4));
        // how far the card is turned (0…1): the figure comes further out the more it is tilted
        // a moderate turn (~35°) is enough to show the whole figure
        const m = Math.min(
          1,
          1.8 * Math.hypot(Math.sin((ay * Math.PI) / 180), Math.sin((ax * Math.PI) / 180)),
        );
        el.style.setProperty("--tilt-m", m.toFixed(4));
      }
      const g = glareRef.current;
      if (g) {
        // the light slides across the face against the turn
        const fy = ((((ay + 90) % 360) + 360) % 360) - 90;
        g.style.transform = `translate(${-fy * 0.9}%, ${ax * 0.9}%)`;
        g.style.opacity = String(Math.min(0.9, 0.25 + (Math.abs(fy) + Math.abs(ax)) / 70));
      }
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const s = spin.current;
      if (!drag.current) {
        spin.current = reduced ? { ...s, ax: 0, ay: s.ty, vx: 0, vy: 0 } : settle(s, dt);
        if (atRest(spin.current))
          spin.current = { ...spin.current, ax: 0, ay: spin.current.ty, vx: 0, vy: 0 };
      }
      paint();
      const pose = { ax: spin.current.ax, ay: spin.current.ay };
      const canvas = canvasRef.current;
      const card = cardRef.current;
      if (sparkly && canvas && card) {
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        const w = Math.round(canvas.clientWidth * dpr);
        const h = Math.round(canvas.clientHeight * dpr);
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
        }
        const out = emit(
          finish,
          prev,
          pose,
          dt,
          { w: card.offsetWidth * scaleRef.current, h: card.offsetHeight * scaleRef.current },
          carry,
        );
        carry = out.carry;
        parts = stepParticles([...parts, ...out.born], dt);
        const ctx = canvas.getContext("2d");
        if (ctx) drawParticles(ctx, parts, finish, PERSPECTIVE * scaleRef.current, dpr);
      }
      prev = pose;
      const resting = !drag.current && spin.current.vx === 0 && spin.current.vy === 0;
      if (resting) setSide(face(spin.current.ay));
      if (resting && !sparkly) {
        raf = 0;
        return;
      }
      raf = requestAnimationFrame(frame);
    };

    wake.current = () => {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    paint();
    wake.current();
    return () => {
      cancelAnimationFrame(raf);
      raf = 0;
      wake.current = () => {};
    };
  }, [finish, reduced, sparkly]);

  // `fit`: as big as the stage allows, keeping room for figures stepping out of the card.
  // Measured before the first paint (layout effect, card hidden until then), so a card
  // swapped in never flashes at the wrong size.
  useLayoutEffect(() => {
    const stage = stageRef.current;
    const card = cardRef.current;
    if (!fit || !stage || !card || typeof ResizeObserver === "undefined") return;
    const measure = () => {
      const w = stage.clientWidth;
      const h = stage.clientHeight;
      const ch = Math.max(fixedH, card.offsetHeight);
      if (!w || !h) {
        setScale((v) => v ?? 1);
        return;
      }
      const k = Math.max(0.5, Math.min(MAX_FIT, (w * FIT_W) / CARD_W, (h * FIT_H - FIT_TOP) / ch));
      scaleRef.current = k;
      setScale(k);
      setFitH(ch);
    };
    const ro = new ResizeObserver(measure);
    ro.observe(stage);
    ro.observe(card);
    measure();
    return () => ro.disconnect();
  }, [fit, fixedH]);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now() };
    // a new turn: up to a full circle from the face the card is on (or heading to)
    spin.current = { ...spin.current, vx: 0, vy: 0, base: spin.current.ty };
    wake.current();
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const now = performance.now();
    const dt = Math.max(0.008, (now - d.t) / 1000);
    const k = scaleRef.current;
    const dx = -((e.clientY - d.y) * DRAG_X) / k;
    const s = spin.current;
    const ax = clampTilt(s.ax + dx);
    const ay = clampTurn(s, s.ay + ((e.clientX - d.x) * DRAG_Y) / k);
    // a smoothed throw speed, used when the finger lets go
    spin.current = {
      ...s,
      ax,
      ay,
      vx: s.vx * 0.5 + ((ax - s.ax) / dt) * 0.5,
      vy: s.vy * 0.5 + ((ay - s.ay) / dt) * 0.5,
    };
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, t: now };
  };
  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (drag.current?.id !== e.pointerId) return;
    // a finger that stopped before letting go doesn't throw the card
    if (performance.now() - drag.current.t > 80) spin.current = { ...spin.current, vx: 0, vy: 0 };
    spin.current = release(spin.current);
    drag.current = null;
    wake.current();
  };

  /** Keyboard: left / right flip to the next face, up / down nod the card, Home / End = front / back. */
  const turn = (dir: 1 | -1) => {
    const s = spin.current;
    // from rest a press starts a new turn; quick presses add up to a full circle at most
    const from = atRest(s) ? { ...s, base: s.ty } : s;
    spin.current = flip(from, dir);
    if (reduced) spin.current = { ...spin.current, ay: spin.current.ty, vy: 0 };
    wake.current();
  };
  const nod = (vx: number) => {
    if (reduced) return;
    spin.current = { ...spin.current, vx: spin.current.vx + vx };
    wake.current();
  };
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const k = e.key;
    if (k === "ArrowRight") turn(1);
    else if (k === "ArrowLeft") turn(-1);
    else if (k === "ArrowUp") nod(260);
    else if (k === "ArrowDown") nod(-260);
    else if (k === "Home" || k === "End") {
      const want = k === "Home" ? "front" : "back";
      if (face(spin.current.ty) !== want) turn(1);
    } else return;
    e.preventDefault();
  };

  const name = getCard(cardId).name;
  const k = scale ?? 1;
  const cardMid = FIT_TOP + (fitH * k) / 2;
  return (
    // overflow-x-clip: a turned card (its near edge in perspective, figures stepping out) must
    // not widen the scroll container — that flashed a scrollbar and made the dialog's UI blink.
    // `fit` clips vertically too: while the turned card's bounds kept crossing the buttons below,
    // Chrome promoted / demoted them to their own layer every few frames and they blinked (Android)
    <div
      className={cn(
        "flex flex-col items-center gap-3 overflow-x-clip",
        fit && "h-full min-h-0 overflow-y-clip",
        className,
      )}
    >
      <div
        ref={stageRef}
        role="slider"
        tabIndex={0}
        aria-label={`${tr("Obróć kartę", "Turn the card")}: ${name}`}
        aria-valuemin={0}
        aria-valuemax={180}
        aria-valuenow={side === "front" ? 0 : 180}
        aria-valuetext={
          side === "front" ? tr("przód karty", "card front") : tr("tył karty", "card back")
        }
        aria-orientation="horizontal"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={onKeyDown}
        className={cn(
          "relative isolate grid w-full cursor-grab touch-none place-items-center rounded-card select-none active:cursor-grabbing",
          // fit: the card hangs at the top (a centred grid item taller than the stage is pushed
          // down before scaling, which cut off the card's bottom on phones)
          fit ? "min-h-0 flex-1 content-start" : "px-1 py-8 sm:px-4",
        )}
        style={{
          perspective: `${PERSPECTIVE * k}px`,
          // look at the card's middle, wherever it hangs in the stage
          perspectiveOrigin: fit ? `50% ${cardMid}px` : undefined,
          paddingTop: fit ? FIT_TOP : undefined,
        }}
      >
        {/* fit: a box of the card's scaled size, so the layout matches what is seen */}
        <div
          className={cn("w-full max-w-sm transform-3d", fit && "max-w-none shrink-0")}
          style={
            fit
              ? {
                  width: CARD_W * k,
                  height: fitH * k,
                  visibility: scale === null ? "hidden" : undefined,
                }
              : undefined
          }
        >
          <div
            className={cn("w-full transform-3d", fit && "w-sm origin-top-left")}
            style={fit ? { transform: `scale(${k})` } : undefined}
          >
            <div ref={cardRef} className="relative w-full transform-3d">
              <div className="relative rounded-card backface-hidden">
                <CardFace
                  cardId={cardId}
                  finish={finish}
                  active
                  stories={false}
                  showLesson={showLesson}
                  depth
                  className={cn(
                    fit && "flex flex-col *:flex-1",
                    fit && (showLesson ? "min-h-[730px]" : "min-h-[634px]"),
                  )}
                />
                {/* the glare stays on the card; figures stepping out of it are not clipped */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 overflow-hidden rounded-card"
                >
                  <span
                    ref={glareRef}
                    className={cn(
                      "absolute -inset-1/2 bg-radial from-white/70 via-white/10 to-transparent to-60% opacity-25 mix-blend-soft-light",
                      finish !== "plain" && "mix-blend-overlay",
                    )}
                  />
                </span>
              </div>
              {sleeve ? (
                <SleeveBack
                  sleeve={sleeve}
                  className="absolute inset-0 rotate-y-180 backface-hidden"
                />
              ) : (
                <CardBack
                  foil="from-logo-blue via-navy-600 to-logo-blue"
                  className="absolute inset-0 rotate-y-180 backface-hidden"
                />
              )}
            </div>
          </div>
        </div>
        {sparkly && (
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute left-0 w-full",
              fit ? "h-full" : "-top-10 h-[calc(100%+5rem)]",
            )}
            // fit: the particles are projected around the canvas centre = the card's middle
            style={fit ? { top: `calc(${cardMid}px - 50%)` } : undefined}
          />
        )}
      </div>
      <PopeInfoButton cardId={cardId} />
    </div>
  );
}
