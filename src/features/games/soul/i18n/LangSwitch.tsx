import { ChipGroup } from "@/ui";
import { cn } from "@/lib/cn";
import { setLang, tr, useLang, type Lang } from "./lang";

const OPTIONS = [
  { value: "pl", label: "🇵🇱 PL", ariaLabel: "Polski" },
  { value: "en", label: "🇬🇧 EN", ariaLabel: "English" },
];

/**
 * Language of the card game, Polish ⇄ English — works at any moment (hub, duel, dialogs).
 * `compact`: one small button for the duel's top bar that switches to the other language.
 */
export function LangSwitch({ compact, className }: { compact?: boolean; className?: string }) {
  const lang = useLang();
  if (compact) {
    const next: Lang = lang === "pl" ? "en" : "pl";
    return (
      <button
        type="button"
        onClick={() => setLang(next)}
        aria-label={next === "en" ? "Switch to English" : "Przełącz na polski"}
        lang={next}
        className={cn(
          "grid min-h-11 min-w-11 place-items-center rounded-full px-2 text-xs font-bold",
          className,
        )}
      >
        <span aria-hidden="true">
          {/* the flag only where the duel's top bar has room */}
          <span className="hidden sm:inline">{next === "en" ? "🇬🇧 " : "🇵🇱 "}</span>
          {next === "en" ? "EN" : "PL"}
        </span>
      </button>
    );
  }
  return (
    <ChipGroup
      size="sm"
      className={className}
      label={tr("Język gry", "Game language")}
      value={lang}
      onChange={(v) => v && setLang(v as Lang)}
      options={OPTIONS}
    />
  );
}
