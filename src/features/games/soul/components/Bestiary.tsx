import { useMemo, useState } from "react";
import { ChipGroup } from "@/ui";
import { cn } from "@/lib/cn";
import { BESTIARY_SIZE, formatBestiaryNumber } from "../data/bestiaryNumbers";
import {
  BESTIARY_GROUPS,
  bestiaryEntries,
  bestiaryGroups,
  bestiaryTally,
  RECOGNIZE_AT,
  type BestiaryEntry,
  type BestiaryKind,
  type Tally,
} from "../collection/bestiary";
import type { Profile } from "../collection/profile";
import { BestiaryCardDialog } from "./BestiaryCardDialog";
import { CardArt } from "./CardArt";
import { CardMini } from "./CardMini";

const Counts = ({ t }: { t: Tally }) => (
  <span className="flex flex-wrap gap-x-4 gap-y-1">
    <span>
      👁️ Spotkane: {t.met} / {t.total}
    </span>
    <span>
      📖 Rozpoznane: {t.recognized} / {t.total}
    </span>
  </span>
);

type Status = "all" | "recognized" | "met" | "unmet";
const STATUS: { value: Status; label: string }[] = [
  { value: "all", label: "Wszystkie" },
  { value: "recognized", label: "📖 Rozpoznane" },
  { value: "met", label: "👁️ W trakcie" },
  { value: "unmet", label: "🔒 Nieznane" },
];
const keep: Record<Status, (e: BestiaryEntry) => boolean> = {
  all: () => true,
  recognized: (e) => e.recognized,
  met: (e) => e.seen > 0 && !e.recognized,
  unmet: (e) => e.seen === 0,
};

/** A locked slot: never met (just the number) or met but not recognized yet (shadowy art + progress). */
function Locked({ entry }: { entry: BestiaryEntry }) {
  const no = formatBestiaryNumber(entry.number);
  const { card, seen } = entry;
  const label = seen
    ? `Nr ${no}: ${card.name} — zablokowana, spotkana ${seen} z ${RECOGNIZE_AT} razy`
    : `Nr ${no} — tej pokusy jeszcze nie spotkałeś`;
  return (
    <div
      role="img"
      aria-label={label}
      className="relative grid aspect-[5/7] place-items-center overflow-hidden rounded-card bg-surface-muted shadow-[inset_0_2px_6px_rgb(0_0_0/0.08)] ring-1 ring-line"
    >
      {seen > 0 && (
        <span
          aria-hidden="true"
          className="absolute inset-0 grid place-items-center bg-navy opacity-50 blur-[2px] grayscale"
        >
          <CardArt cardId={card.id} emojiClass="text-5xl" />
        </span>
      )}
      <span aria-hidden="true" className="relative flex flex-col items-center gap-1 px-1">
        <span className="text-2xl sm:text-3xl">🔒</span>
        <span
          className={cn(
            "font-display text-lg font-extrabold sm:text-xl",
            seen ? "text-white drop-shadow" : "text-ink-muted",
          )}
        >
          {no}
        </span>
        {seen > 0 && (
          <span className="line-clamp-2 text-center text-xs font-bold text-white drop-shadow">
            {card.name}
          </span>
        )}
      </span>
      {seen > 0 && (
        <span aria-hidden="true" className="absolute inset-x-2 bottom-2 flex flex-col gap-0.5">
          <span className="h-1.5 overflow-hidden rounded-full bg-white/70">
            <span
              className="block h-full origin-left rounded-full bg-accent"
              style={{ transform: `scaleX(${seen / RECOGNIZE_AT})` }}
            />
          </span>
          <span className="text-center text-[0.65rem] font-bold text-white drop-shadow">
            {seen}/{RECOGNIZE_AT}
          </span>
        </span>
      )}
    </div>
  );
}

function Open({ entry, onOpen }: { entry: BestiaryEntry; onOpen: () => void }) {
  const no = formatBestiaryNumber(entry.number);
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Nr ${no}: ${entry.card.name} — rozpoznana. Obejrzyj z bliska.`}
      className="group relative block aspect-[5/7] w-full rounded-card"
    >
      <span className="relative block size-full transition-transform group-hover:-translate-y-1 group-hover:scale-[1.03]">
        <CardMini cardId={entry.card.id} finish="plain" />
      </span>
      <span
        aria-hidden="true"
        className="absolute -right-1.5 -bottom-1.5 rounded-full bg-navy px-2 py-0.5 text-xs font-extrabold text-white tabular-nums shadow-card"
      >
        {no}
      </span>
    </button>
  );
}

/**
 * Educational part, laid out like the album: every demon card has a numbered slot. Cards not
 * recognized yet are locked (never met: just the number; met: a shadow of the art and how many
 * sightings are left) and cannot be opened. A recognized card opens full screen, to be turned
 * in 3D with its "how it tempts / how to resist" lesson.
 */
export function Bestiary({ profile }: { profile: Profile }) {
  const entries = useMemo(() => bestiaryEntries(profile), [profile]);
  const all = bestiaryTally(bestiaryGroups(profile));
  const [status, setStatus] = useState<Status>("all");
  const [kind, setKind] = useState<BestiaryKind | null>(null);
  const [open, setOpen] = useState<string | null>(null);
  const shown = entries.filter((e) => keep[status](e) && (!kind || e.card.kind === kind));
  const recognized = shown.filter((e) => e.recognized);
  return (
    <div className="flex flex-col gap-5">
      <div className="flex max-w-3xl flex-col gap-3 rounded-card bg-surface p-5 shadow-card">
        <h3 className="font-display text-lg font-extrabold text-navy">Bestiariusz pokus</h3>
        <p className="rounded-lg bg-navy px-4 py-3 text-sm font-bold text-white">
          <Counts t={all} />
        </p>
        <div
          role="progressbar"
          aria-label="Rozpoznane pokusy"
          aria-valuemin={0}
          aria-valuemax={BESTIARY_SIZE}
          aria-valuenow={all.recognized}
          className="h-2 overflow-hidden rounded-full bg-surface-muted"
        >
          <span
            className="block h-full origin-left rounded-full bg-gradient-to-r from-hell-600 via-ember to-logo-yellow"
            style={{ transform: `scaleX(${all.recognized / BESTIARY_SIZE})` }}
          />
        </div>
        <p className="text-ink">
          Pomioty w tej grze rzadko kuszą czymś wielkim i strasznym. Częściej podsuwają drobiazgi:
          „jeszcze pięć minut”, jeszcze jeden filmik, jedną plotkę, porównanie z kimś. Właśnie
          dlatego są groźne — małe kroki łatwo przeoczyć.
        </p>
        <p className="text-sm text-ink-muted">
          Każda pokusa ma swój numer. Karta jest zablokowana, dopóki jej nie rozpoznasz — gdy
          spotkasz ją w walce {RECOGNIZE_AT} razy, odblokujesz ją: dotknij jej, aby wziąć ją do
          ręki, obejrzeć pod różnymi kątami i dowiedzieć się, jak kusi i jak się bronić.
        </p>
        <p className="text-sm text-ink-muted">
          Inspiracja: C.S. Lewis, „Listy starego diabła do młodego” — książka, w której doświadczony
          diabeł radzi bratankowi, jak odciągnąć człowieka od Boga. Czytana „na odwrót” jest
          świetnym poradnikiem duchowej walki. Teksty w grze są nasze, a wuj Siarkowąs i Smołek to
          postacie wymyślone dla tej gry.
        </p>
      </div>
      {all.met === 0 && (
        <p className="max-w-3xl rounded-card bg-surface p-5 text-ink shadow-card">
          Nie spotkałeś jeszcze żadnej pokusy. Stań do walki — każda karta, którą zagra przeciwnik,
          trafi do bestiariusza.
        </p>
      )}
      <div className="flex flex-col gap-2">
        <ChipGroup
          label="Pokaż pokusy"
          value={status}
          onChange={(v) => setStatus((v as Status | null) ?? "all")}
          options={STATUS}
        />
        <ChipGroup
          label="Rodzaj karty"
          allowClear
          value={kind}
          onChange={(v) => setKind(v as BestiaryKind | null)}
          options={BESTIARY_GROUPS.map((g) => ({ value: g.kind, label: g.label }))}
        />
      </div>
      {shown.length ? (
        <ul className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6">
          {shown.map((e) => (
            <li key={e.card.id}>
              {e.recognized ? (
                <Open entry={e} onOpen={() => setOpen(e.card.id)} />
              ) : (
                <Locked entry={e} />
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-ink-muted">Nie ma tu jeszcze żadnej karty.</p>
      )}
      <BestiaryCardDialog
        entries={recognized}
        cardId={open}
        onSelect={setOpen}
        onClose={() => setOpen(null)}
      />
    </div>
  );
}
