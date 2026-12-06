import { useCallback, useEffect, useRef, useState } from "react";
import { Button, Spinner } from "@/ui";
import type { DeckList } from "../engine/state";
import { LobbyCards } from "./LobbyCards";
import { codeError, errorText, isCode, type LobbyError, type Phase } from "./lobby";
import { checkRoom, createRoom, wakeServer, type ServerStatus } from "./online";
import { sitDown } from "./onlineSession";
import { saveName, type Session } from "./session";
import type { OnlineLink } from "./wsLink";
import { tr } from "../i18n/lang";

interface Props {
  name: string;
  deck: DeckList;
  sleeve?: string;
  onStart: (s: Session) => void;
}

type Server = { k: "checking" } | { k: "waking" } | { k: "ready"; s: ServerStatus } | { k: "down" };

/** "Online": rooms and games live on the game server; it may need a minute to wake up first. */
export function OnlinePanel({ name, deck, sleeve, onStart }: Props) {
  const [code, setCode] = useState("");
  const [phase, setPhase] = useState<Phase>({ k: "idle" });
  const [error, setError] = useState<LobbyError>(null);
  const [server, setServer] = useState<Server>({ k: "checking" });
  const waking = useRef<Promise<ServerStatus> | null>(null);
  const pending = useRef<OnlineLink | null>(null);
  const alive = useRef(true);

  /** Every action waits for `/api/status` first — the free server sleeps when nobody plays. */
  const awake = useCallback(() => {
    waking.current ??= wakeServer({
      onSlow: () => alive.current && setServer((s) => (s.k === "ready" ? s : { k: "waking" })),
    }).then(
      (s) => {
        if (alive.current) setServer({ k: "ready", s });
        return s;
      },
      (e: unknown) => {
        waking.current = null;
        if (alive.current) setServer({ k: "down" });
        throw e;
      },
    );
    return waking.current;
  }, []);

  useEffect(() => {
    alive.current = true;
    awake().catch(() => undefined);
    return () => {
      alive.current = false;
      const l = pending.current;
      l?.send({ t: "bye" });
      l?.close();
    };
  }, [awake]);

  const drop = () => {
    const l = pending.current;
    pending.current = null;
    l?.send({ t: "bye" });
    l?.close();
  };
  const fail = (where: "host" | "join", e: unknown) => {
    if (!alive.current) return;
    drop();
    setPhase({ k: "idle" });
    setError({ where, text: errorText(e) });
  };
  const start = (s: Session) => {
    pending.current = null;
    if (!alive.current) return s.link.close();
    onStart(s);
  };

  const open = async () => {
    saveName(name.trim());
    setError(null);
    setPhase({ k: "opening" });
    try {
      await awake();
      const room = await createRoom();
      const seated = await sitDown(room, name, deck, sleeve);
      if (!alive.current) return seated.link.close();
      pending.current = seated.link;
      setPhase({ k: "hosting", code: room });
      seated.started.then(start, (e: unknown) => fail("host", e));
    } catch (e) {
      fail("host", e);
    }
  };
  const cancel = () => {
    drop();
    setPhase({ k: "idle" });
  };
  const join = async () => {
    if (!isCode(code)) return setError({ where: "join", text: codeError() });
    saveName(name.trim());
    setError(null);
    setPhase({ k: "joining" });
    try {
      await awake();
      await checkRoom(code);
      const seated = await sitDown(code, name, deck, sleeve);
      pending.current = seated.link;
      start(await seated.started);
    } catch (e) {
      fail("join", e);
    }
  };

  const wakingUp = server.k === "waking" || server.k === "checking";
  return (
    <div className="flex flex-col gap-4">
      <ServerLine server={server} onRetry={() => void awake().catch(() => undefined)} />
      <LobbyCards
        phase={phase}
        error={error}
        code={code}
        onCode={setCode}
        onOpen={() => void open()}
        onCancel={cancel}
        onJoin={() => void join()}
        openingText={
          wakingUp
            ? tr("Czekam na serwer…", "Waiting for the server…")
            : tr("Zakładam grę…", "Creating the game…")
        }
        joiningText={
          wakingUp
            ? tr("Czekam na serwer…", "Waiting for the server…")
            : tr("Łączę…", "Connecting…")
        }
      />
    </div>
  );
}

function ServerLine({ server, onRetry }: { server: Server; onRetry: () => void }) {
  return (
    <div
      role="status"
      className="flex min-h-11 flex-wrap items-center gap-2 rounded-card bg-surface px-4 py-2 text-sm text-ink shadow-card"
    >
      {server.k === "ready" ? (
        <>
          <span aria-hidden="true">🟢</span>
          {tr("Serwer gry gotowy", "Game server ready")}
          <span className="text-ink-muted">
            ·{" "}
            {tr(
              `pokoje: ${server.s.rooms.total}, graczy online: ${server.s.playersOnline}`,
              `rooms: ${server.s.rooms.total}, players online: ${server.s.playersOnline}`,
            )}
          </span>
        </>
      ) : server.k === "down" ? (
        <>
          <span aria-hidden="true">🔴</span>
          {tr("Serwer gry nie odpowiada.", "The game server isn't responding.")}
          <Button size="sm" variant="outline" onClick={onRetry}>
            {tr("Spróbuj ponownie", "Try again")}
          </Button>
        </>
      ) : (
        <>
          <Spinner />
          {server.k === "waking"
            ? tr(
                "Serwer gry się budzi — to może potrwać do minuty…",
                "The game server is waking up — this can take up to a minute…",
              )
            : tr("Łączę z serwerem gry…", "Connecting to the game server…")}
        </>
      )}
    </div>
  );
}
