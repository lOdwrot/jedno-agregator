import { useEffect, useRef, useState } from "react";
import type { DeckList } from "../engine/state";
import { guestHandshake, hostHandshake } from "./handshake";
import type { Link } from "./link";
import { LobbyCards } from "./LobbyCards";
import { codeError, errorText, isCode, type LobbyError, type Phase } from "./lobby";
import { hostGame, joinGame, type Hosting } from "./peerLink";
import { saveName, type Session } from "./session";
import { tr } from "../i18n/lang";

interface Props {
  name: string;
  deck: DeckList;
  sleeve?: string;
  onStart: (s: Session) => void;
}

/** "Lokalnie": the two browsers talk directly over WebRTC (PeerJS only introduces them). */
export function LocalPanel({ name, deck, sleeve, onStart }: Props) {
  const [code, setCode] = useState("");
  const [phase, setPhase] = useState<Phase>({ k: "idle" });
  const [error, setError] = useState<LobbyError>(null);
  const hosting = useRef<Hosting | null>(null);
  const pending = useRef<Link | null>(null);
  const alive = useRef(true);

  // leaving the tab cancels whatever was not handed to the duel yet
  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      hosting.current?.cancel();
      pending.current?.close();
    };
  }, []);

  const fail = (where: "host" | "join", e: unknown) => {
    if (!alive.current) return;
    pending.current?.close();
    pending.current = null;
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
      const h = await hostGame((link) => {
        pending.current = link;
        setPhase({ k: "dealing" });
        hostHandshake(link, name, deck, sleeve).then(start, (e: unknown) => fail("host", e));
      });
      if (!alive.current) return h.cancel();
      hosting.current = h;
      setPhase((p) => (p.k === "opening" ? { k: "hosting", code: h.code } : p));
    } catch (e) {
      fail("host", e);
    }
  };
  const cancel = () => {
    hosting.current?.cancel();
    hosting.current = null;
    setPhase({ k: "idle" });
  };
  const join = async () => {
    if (!isCode(code)) return setError({ where: "join", text: codeError() });
    saveName(name.trim());
    setError(null);
    setPhase({ k: "joining" });
    try {
      const link = await joinGame(code);
      pending.current = link;
      start(await guestHandshake(link, name, deck, sleeve));
    } catch (e) {
      fail("join", e);
    }
  };

  return (
    <LobbyCards
      phase={phase}
      error={error}
      code={code}
      onCode={setCode}
      onOpen={() => void open()}
      onCancel={cancel}
      onJoin={() => void join()}
      openingText={tr("Zakładam grę…", "Creating the game…")}
      joiningText={tr("Łączę…", "Connecting…")}
    />
  );
}
