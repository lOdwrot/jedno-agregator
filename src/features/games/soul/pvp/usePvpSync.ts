import { useCallback, useEffect, useRef } from "react";
import type { Action } from "../engine/actions";
import type { Link } from "./link";
import { DuelSync, type Role, type SyncTarget } from "./sync";

/** Connects a duel player to the other browser (or the game server); returns the move function. */
export function usePvpSync(
  net: { role: Role; link: Link; server?: boolean } | undefined,
  player: SyncTarget & { busy: boolean },
): ((a: Action) => void) | null {
  const sync = useRef<DuelSync | null>(null);
  const target = useRef<SyncTarget>(player);
  useEffect(() => {
    target.current = player;
  });
  const role = net?.role;
  const link = net?.link;
  const server = !!net?.server;
  useEffect(() => {
    if (!role || !link) return;
    const s = new DuelSync(
      role,
      link,
      {
        canonical: () => target.current.canonical(),
        push: (a) => target.current.push(a),
        reset: (g) => target.current.reset(g),
      },
      server,
    );
    sync.current = s;
    return () => {
      s.dispose();
      sync.current = null;
    };
  }, [role, link, server]);
  const { busy } = player;
  const move = useCallback((a: Action) => !busy && sync.current?.move(a), [busy]);
  return net ? move : null;
}
