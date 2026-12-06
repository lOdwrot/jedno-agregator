import { Button, Spinner, TextField } from "@/ui";
import type { LobbyError, Phase } from "./lobby";
import { tr } from "../i18n/lang";

const card = "flex flex-col gap-3 rounded-card bg-surface p-5 shadow-card";

interface Props {
  phase: Phase;
  error: LobbyError;
  code: string;
  onCode: (code: string) => void;
  onOpen: () => void;
  onCancel: () => void;
  onJoin: () => void;
  /** Spinner text while creating the game (e.g. while the server wakes up). */
  openingText: string;
  joiningText: string;
}

/** The two cards of the multiplayer lobby: create a game (shows the code) and join one. */
export function LobbyCards(p: Props) {
  const { phase, error } = p;
  const busy = phase.k !== "idle";
  return (
    <div className="grid gap-5 md:grid-cols-2">
      <section className={card} aria-labelledby="pvp-host">
        <h3 id="pvp-host" className="font-display text-lg font-extrabold text-navy">
          {tr("Załóż grę", "Create a game")}
        </h3>
        {phase.k === "hosting" || phase.k === "dealing" ? (
          <>
            <p className="text-ink">
              {tr(
                "Podaj ten kod osobie, z którą chcesz zagrać:",
                "Give this code to the person you want to play with:",
              )}
            </p>
            <p
              className="font-display text-5xl font-extrabold tracking-[0.3em] text-navy"
              aria-label={`${tr("Kod gry", "Game code")}: ${phase.k === "hosting" ? phase.code.split("").join(" ") : ""}`}
            >
              {phase.k === "hosting" ? phase.code : "····"}
            </p>
            <p role="status" className="flex items-center gap-2 text-sm text-ink-muted">
              <Spinner />
              {phase.k === "dealing"
                ? tr(
                    "Rywal dołącza — tasujemy talie…",
                    "The rival is joining — shuffling the decks…",
                  )
                : tr("Czekam na rywala…", "Waiting for the rival…")}
            </p>
            {phase.k === "hosting" && (
              <Button variant="outline" className="self-start" onClick={p.onCancel}>
                {tr("Anuluj", "Cancel")}
              </Button>
            )}
          </>
        ) : (
          <>
            <p className="text-ink">
              {tr(
                "Dostaniesz kod do przekazania rywalowi.",
                "You'll get a code to give to the rival.",
              )}
            </p>
            <Button className="self-start" disabled={busy} onClick={p.onOpen}>
              {phase.k === "opening" ? (
                <>
                  <Spinner /> {p.openingText}
                </>
              ) : (
                tr("Załóż grę", "Create a game")
              )}
            </Button>
          </>
        )}
        {error?.where === "host" && (
          <p role="alert" className="text-sm font-bold text-danger">
            {error.text}
          </p>
        )}
      </section>
      <section className={card} aria-labelledby="pvp-join">
        <h3 id="pvp-join" className="font-display text-lg font-extrabold text-navy">
          {tr("Dołącz do gry", "Join a game")}
        </h3>
        <form
          className="flex flex-col gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            p.onJoin();
          }}
        >
          <TextField
            label={tr("Kod gry", "Game code")}
            hint={tr(
              "4 cyfry od osoby, która założyła grę",
              "4 digits from the person who created the game",
            )}
            value={p.code}
            onChange={(v) => p.onCode(v.replace(/\D/g, "").slice(0, 4))}
            inputMode="numeric"
            autoComplete="off"
            placeholder="0000"
            disabled={busy}
            error={error?.where === "join" ? error.text : null}
            inputClassName="max-w-40 text-center font-display text-2xl tracking-[0.3em]"
          />
          <Button type="submit" className="self-start" disabled={busy}>
            {phase.k === "joining" ? (
              <>
                <Spinner /> {p.joiningText}
              </>
            ) : (
              tr("Dołącz", "Join")
            )}
          </Button>
        </form>
      </section>
    </div>
  );
}
