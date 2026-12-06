import { useCallback, useEffect, useMemo, useState } from "react";
import { Button } from "@/ui";
import type { Game } from "../engine/state";
import { DuelView } from "../components/DuelView";
import { PvpResult } from "./PvpResult";
import { newPvpGame, type Session } from "./session";
import type { OnlineLink } from "./wsLink";
import { tr } from "../i18n/lang";

interface Props {
  session: Session;
  onExit: () => void;
}

const isOnline = (l: Session["link"]): l is OnlineLink => "onStatus" in l;

/** Two-player duel screen: the shared board, rematches and what happens when the other one leaves. */
export function PvpDuel({ session, onExit }: Props) {
  const { role, link, names, server } = session;
  const rival = role === "host" ? names.ai : names.me;
  const [game, setGame] = useState({ g: session.game, key: 0 });
  const [over, setOver] = useState<Game | null>(null);
  const [gone, setGone] = useState<string | null>(null);
  const [rematch, setRematch] = useState<"asked" | "wanted" | null>(null);
  /** Online: whose connection dropped for a moment (the server keeps the game meanwhile). */
  const [away, setAway] = useState<"rival" | "me" | null>(null);
  const net = useMemo(() => ({ role, link, server }), [role, link, server]);
  // the screen shows its own seat at the bottom: the guest sees the host's sleeve on top
  const sleeves =
    role === "host" ? session.sleeves : { me: session.sleeves.ai, ai: session.sleeves.me };

  const fresh = useCallback((g: Game) => {
    setOver(null);
    setRematch(null);
    setGame((p) => ({ g, key: p.key + 1 }));
  }, []);

  const deal = useCallback(() => {
    if (!session.decks) return;
    const g = newPvpGame(session.decks, names);
    link.send({ t: "start", game: g, sleeves: session.sleeves });
    fresh(g);
  }, [fresh, link, names, session.decks, session.sleeves]);

  useEffect(() => {
    const off = link.onMessage((m) => {
      // online the server deals every game (to both); over WebRTC the host deals it itself
      if (m.t === "start" && (server || role === "guest")) fresh(m.game);
      if (m.t === "rematch" && (server || role === "host"))
        setRematch((r) => (r === "asked" ? r : "wanted"));
      if (m.t === "bye") setGone(tr(`${rival} opuszcza pojedynek.`, `${rival} leaves the duel.`));
      if (m.t === "away") setAway("rival");
      if (m.t === "back") setAway(null);
    });
    const offStatus = isOnline(link)
      ? link.onStatus((s) => setAway(s === "reconnecting" ? "me" : null))
      : () => undefined;
    const offClose = link.onClose(() =>
      setGone(
        (g) =>
          g ??
          (server
            ? tr(
                "Utracono połączenie z serwerem gry.",
                "The connection to the game server was lost.",
              )
            : tr(
                "Połączenie z rywalem zostało przerwane.",
                "The connection to the rival was lost.",
              )),
      ),
    );
    return () => {
      off();
      offStatus();
      offClose();
    };
  }, [fresh, link, role, rival, server]);

  const leave = () => {
    link.send({ t: "bye" });
    setTimeout(() => link.close(), 300);
    onExit();
  };
  const again = () => {
    if (role === "host" && !server) return deal();
    link.send({ t: "rematch" });
    setRematch("asked");
  };

  return (
    <DuelView
      key={game.key}
      initial={game.g}
      opponent={{ emoji: "🤝", name: rival }}
      sleeves={sleeves}
      net={net}
      frozen={!!gone}
      onOver={setOver}
      exitLabel={tr("Opuść pojedynek", "Leave the duel")}
      onExit={leave}
      notice={
        gone ? (
          <div
            role="alert"
            className="absolute inset-x-2 top-2 mx-auto max-w-sm rounded-card bg-surface p-4 text-center text-ink shadow-lift"
          >
            <p className="font-bold text-navy">{gone}</p>
            <Button className="mt-3" onClick={leave}>
              {tr("Wróć do menu", "Back to the menu")}
            </Button>
          </div>
        ) : (
          away && (
            <p
              role="status"
              className="absolute inset-x-2 top-2 mx-auto max-w-sm rounded-card bg-surface p-3 text-center text-sm font-bold text-navy shadow-lift"
            >
              {away === "me"
                ? tr("Łączę ponownie z serwerem…", "Reconnecting to the server…")
                : tr(
                    `${rival} stracił(a) połączenie — gra czeka na powrót…`,
                    `${rival} lost the connection — the game waits for them…`,
                  )}
            </p>
          )
        )
      }
      result={
        over &&
        !gone && (
          <PvpResult
            over={over}
            rival={rival}
            rematch={rematch}
            dealer={server ? "server" : role === "host" ? "me" : "rival"}
            onAgain={again}
            onLeave={leave}
          />
        )
      }
    />
  );
}
