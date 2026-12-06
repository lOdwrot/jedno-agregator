/**
 * "Online" multiplayer: the game server (`server/`, on Render) keeps the room and the game state.
 * REST first (wake the server up, create / check a room), then one WebSocket per player for the game.
 * The free Render instance sleeps when unused — the first request can take up to a minute.
 */
import { tr } from "../i18n/lang";

/** Hard-coded for now; `VITE_PVP_SERVER` overrides it (e.g. `http://localhost:8787` for tests). */
export const SERVER_URL =
  (import.meta.env.VITE_PVP_SERVER as string | undefined) || "https://walka-o-dusze.onrender.com";

export const wsUrl = (base = SERVER_URL) => base.replace(/^http/, "ws").replace(/\/$/, "") + "/ws";

export class OnlineError extends Error {}

const down = () =>
  new OnlineError(
    tr(
      "Serwer gry nie odpowiada. Sprawdź internet i spróbuj jeszcze raz.",
      "The game server isn't responding. Check your internet connection and try again.",
    ),
  );

export interface ServerStatus {
  ok: boolean;
  protocol: number;
  rooms: { total: number; waiting: number; playing: number; finished: number };
  playersOnline: number;
}

async function getJson<T>(path: string, init: RequestInit = {}, ms = 15000): Promise<T> {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), ms);
  const stop = () => ctrl.abort();
  init.signal?.addEventListener("abort", stop);
  try {
    const res = await fetch(SERVER_URL + path, { ...init, signal: ctrl.signal });
    if (!res.ok && res.status !== 404) throw down();
    return (await res.json()) as T;
  } finally {
    clearTimeout(t);
    init.signal?.removeEventListener("abort", stop);
  }
}

/**
 * Asks for `/api/status` until the server answers. A sleeping Render instance holds (or fails)
 * the first requests while it starts: `onSlow` fires when it takes longer than a moment.
 */
export async function wakeServer(
  opts: { onSlow?: () => void; signal?: AbortSignal; within?: number } = {},
): Promise<ServerStatus> {
  const { onSlow, signal, within = 120_000 } = opts;
  const until = Date.now() + within;
  const slow = setTimeout(() => onSlow?.(), 2500);
  try {
    for (;;) {
      if (signal?.aborted) throw new OnlineError("aborted");
      try {
        const s = await getJson<ServerStatus>("/api/status", { signal }, 30_000);
        if (s.ok) return s;
      } catch (e) {
        if (signal?.aborted) throw e;
      }
      if (Date.now() > until) throw down();
      onSlow?.();
      await new Promise((r) => setTimeout(r, 2000));
    }
  } finally {
    clearTimeout(slow);
  }
}

/** A new room on the server — its 4-digit code. */
export async function createRoom(): Promise<string> {
  const r = await getJson<{ code?: string }>("/api/rooms", { method: "POST" });
  if (!r.code) throw down();
  return r.code;
}

/** Throws a friendly error when there is no such room or it is full. */
export async function checkRoom(code: string): Promise<void> {
  const r = await getJson<{ exists: boolean; open?: number }>(`/api/rooms/${code}`);
  if (!r.exists)
    throw new OnlineError(
      tr(
        "Nie ma gry o takim kodzie. Sprawdź cyfry i czy rywal nadal czeka.",
        "There's no game with this code. Check the digits and whether the rival is still waiting.",
      ),
    );
  if (!r.open)
    throw new OnlineError(tr("Ta gra ma już dwóch graczy.", "This game already has two players."));
}
