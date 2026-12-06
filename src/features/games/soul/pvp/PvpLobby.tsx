import { useState } from "react";
import { Button, ChipGroup, TextField } from "@/ui";
import type { DeckList } from "../engine/state";
import { LocalPanel } from "./LocalPanel";
import { OnlinePanel } from "./OnlinePanel";
import { loadName, type Session } from "./session";
import { tr } from "../i18n/lang";

interface Props {
  deck: DeckList;
  /** The player's card sleeve — the rival sees it too. */
  sleeve?: string;
  problems: string[];
  onEditDeck: () => void;
  onStart: (s: Session) => void;
}

/** "online": through the game server (WebSocket); "local": browser to browser (WebRTC). */
export type PvpMode = "online" | "local";
const MODE_KEY = "jedno-walka-o-dusze:pvp-mode";

function loadMode(): PvpMode {
  try {
    return localStorage.getItem(MODE_KEY) === "local" ? "local" : "online";
  } catch {
    return "online";
  }
}
function saveMode(m: PvpMode) {
  try {
    localStorage.setItem(MODE_KEY, m);
  } catch {
    /* private mode */
  }
}

const card = "flex flex-col gap-3 rounded-card bg-surface p-5 shadow-card";

/** Multiplayer lobby: one person opens a game and reads out the 4-digit code, the other types it in. */
export function PvpLobby({ deck, sleeve, problems, onEditDeck, onStart }: Props) {
  const [name, setName] = useState(loadName);
  const [mode, setMode] = useState<PvpMode>(loadMode);

  if (problems.length)
    return (
      <div className={card}>
        <h2 className="font-display text-xl font-extrabold text-navy">
          {tr("Najpierw przygotuj talię", "Prepare your deck first")}
        </h2>
        <ul className="list-disc pl-5 text-ink">
          {problems.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        <Button className="self-start" onClick={onEditDeck}>
          {tr("Popraw talię", "Fix the deck")}
        </Button>
      </div>
    );

  const panel = { name, deck, sleeve, onStart };

  return (
    <div className="flex flex-col gap-5">
      <div className="rounded-card bg-navy p-5 text-white shadow-card">
        <h2 className="font-display text-xl font-extrabold text-logo-yellow">
          <span aria-hidden="true">🤝 </span>
          {tr("Pojedynek z przyjacielem", "Duel with a friend")}
        </h2>
        <p className="mt-2 max-w-prose text-sm">
          {tr(
            "Zagraj na dwóch urządzeniach przez internet. Każdy walczy swoją talią. Jedna osoba zakłada grę i podaje 4-cyfrowy kod, druga wpisuje go i dołącza. Pojedynki z przyjacielem nie dają talentów — liczy się dobra zabawa.",
            "Play on two devices over the internet. Each of you fights with your own deck. One person creates a game and shares a 4-digit code, the other types it in and joins. Duels with a friend give no talents — it's all about having fun.",
          )}
        </p>
      </div>
      <TextField
        label={tr("Twoje imię (zobaczy je rywal)", "Your name (the rival will see it)")}
        value={name}
        onChange={setName}
        maxLength={20}
        autoComplete="nickname"
        placeholder={tr("np. Ania", "e.g. Anna")}
        className="max-w-sm"
      />
      <div className="flex flex-col gap-2">
        <ChipGroup
          label={tr("Sposób połączenia", "Connection")}
          value={mode}
          onChange={(v) => {
            const m = v === "local" ? "local" : "online";
            setMode(m);
            saveMode(m);
          }}
          options={[
            { value: "online", label: tr("🌐 Online (serwer)", "🌐 Online (server)") },
            { value: "local", label: tr("📡 Lokalnie (WebRTC)", "📡 Local (WebRTC)") },
          ]}
        />
        <p className="max-w-prose text-sm text-ink-muted">
          {mode === "online"
            ? tr(
                "Gra toczy się na naszym serwerze: działa w każdej sieci, a po chwilowym zerwaniu połączenia wracasz do tej samej partii.",
                "The game runs on our server: it works on any network, and after a brief disconnect you come back to the same game.",
              )
            : tr(
                "Urządzenia łączą się bezpośrednio (WebRTC). Najlepiej działa, gdy oboje jesteście w tej samej sieci.",
                "The devices connect directly (WebRTC). Works best when you are both on the same network.",
              )}
        </p>
      </div>
      {mode === "online" ? <OnlinePanel {...panel} /> : <LocalPanel {...panel} />}
    </div>
  );
}
