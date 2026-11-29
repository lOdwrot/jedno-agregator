import { useId, useRef, type KeyboardEvent, type ReactNode } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/cn";
import { useControllable } from "../useControllable";
import { usePrefersReducedMotion } from "../effects/useMediaQuery";

export interface ChipOption {
  value: string;
  label: ReactNode;
  /** Optional accessible name if `label` is not plain text. */
  ariaLabel?: string;
  /** Shown but not selectable (greyed out, skipped by the arrow keys). */
  disabled?: boolean;
  /**
   * A small extra button joined to the chip's right end (a split pill), e.g. "i" for details.
   * It is a separate tab stop and never changes the selection.
   */
  action?: ChipAction;
}

export interface ChipAction {
  /** Accessible name (required, Polish), e.g. "Pokaż talię: Talia 1". */
  label: string;
  icon: ReactNode;
  onClick: () => void;
}

export interface ChipGroupProps {
  options: ChipOption[];
  /** Controlled value (`null` = nothing selected). */
  value?: string | null;
  defaultValue?: string | null;
  onChange?: (value: string | null) => void;
  /** Clicking the active chip again clears the selection (-> null). */
  allowClear?: boolean;
  /** Accessible name of the group (required). */
  label: string;
  /** `sm`: tighter chips (still 44px tall), e.g. to keep a row of three on one line on a phone. */
  size?: "md" | "sm";
  className?: string;
}

/** Single-select pill group: role=radiogroup, roving tabindex, arrow keys, animated active pill. */
export function ChipGroup({
  options,
  value,
  defaultValue = null,
  onChange,
  allowClear,
  label,
  size = "md",
  className,
}: ChipGroupProps) {
  const [current, setCurrent] = useControllable<string | null>(value, defaultValue, onChange);
  const uid = useId();
  const reduce = usePrefersReducedMotion();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeIdx = options.findIndex((o) => o.value === current && !o.disabled);
  const firstEnabled = Math.max(
    0,
    options.findIndex((o) => !o.disabled),
  );
  const tabbable = activeIdx >= 0 ? activeIdx : firstEnabled;

  /** Moves from `from` by `step` (±1) to the next enabled chip, wrapping around. */
  const move = (from: number, step: 1 | -1) => {
    const n = options.length;
    for (let k = 1; k <= n; k++) {
      const i = (((from + step * k) % n) + n) % n;
      const opt = options[i];
      if (opt && !opt.disabled) {
        setCurrent(opt.value);
        refs.current[i]?.focus();
        return;
      }
    }
  };

  const onKeyDown = (e: KeyboardEvent, i: number) => {
    const map: Record<string, [number, 1 | -1] | undefined> = {
      ArrowRight: [i, 1],
      ArrowDown: [i, 1],
      ArrowLeft: [i, -1],
      ArrowUp: [i, -1],
      Home: [-1, 1],
      End: [options.length, -1],
    };
    const next = map[e.key];
    if (next === undefined) return;
    e.preventDefault();
    move(...next);
  };

  return (
    <div role="radiogroup" aria-label={label} className={cn("flex flex-wrap gap-2", className)}>
      {options.map((o, i) => {
        const active = i === activeIdx;
        const chip = (
          <button
            key={o.value}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={o.ariaLabel}
            tabIndex={i === tabbable ? 0 : -1}
            disabled={o.disabled}
            onClick={() => setCurrent(active && allowClear ? null : o.value)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className={cn(
              "relative inline-flex min-h-11 items-center rounded-pill py-1.5 text-sm font-semibold transition-colors",
              size === "sm" ? "px-3" : "px-4",
              o.action && "rounded-r-none pr-3",
              active
                ? "font-bold text-white"
                : o.disabled
                  ? "cursor-not-allowed bg-pill/50 text-ink-muted/70"
                  : "bg-pill text-ink-muted hover:bg-pill/70 hover:text-navy",
            )}
          >
            {active && (
              <motion.span
                layoutId={`chip-pill-${uid}`}
                aria-hidden="true"
                className={cn(
                  "absolute inset-0 rounded-pill bg-accent-strong",
                  o.action && "rounded-r-none",
                )}
                transition={
                  reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 32 }
                }
              />
            )}
            <span className="relative">{o.label}</span>
          </button>
        );
        if (!o.action) return chip;
        const { action } = o;
        return (
          <span key={o.value} className="inline-flex items-stretch">
            {chip}
            <button
              type="button"
              aria-label={action.label}
              onClick={action.onClick}
              className={cn(
                "inline-flex min-h-11 min-w-11 items-center justify-center rounded-r-pill border-l pr-1 transition-colors",
                active
                  ? "border-white/40 bg-accent-strong text-white hover:bg-accent-ink"
                  : "border-line bg-pill text-navy hover:bg-pill/70",
              )}
            >
              {action.icon}
            </button>
          </span>
        );
      })}
    </div>
  );
}
