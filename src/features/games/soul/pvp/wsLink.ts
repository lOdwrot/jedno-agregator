/**
 * A `Link` to the game server over a WebSocket. A dropped connection (phone switching networks,
 * tab in the background) is retried for a while with the seat token; the server then sends the
 * whole game state back. `onClose` fires only when that fails too.
 */
import type { PlayerId } from "../engine/state";
import { Listeners, type Link } from "./link";
import { OnlineError, wsUrl } from "./online";
import { asMsg, PROTOCOL, type Msg } from "./protocol";
import { tr } from "../i18n/lang";

export type LinkStatus = "online" | "reconnecting";

export interface OnlineLink extends Link {
  onStatus(fn: (s: LinkStatus) => void): () => void;
}

type Hello = Omit<Extract<Msg, { t: "join" }>, "t" | "v" | "code" | "token">;

const RETRY_MS = [500, 1000, 2000, 3000, 5000, 5000, 8000, 10000];
const OPEN_TIMEOUT = 20000;

/** Takes a seat in the room `code`; resolves once the server answered `joined`. */
export function connectRoom(
  code: string,
  hello: Hello,
  make: (url: string) => WebSocket = (url) => new WebSocket(url),
): Promise<{ link: OnlineLink; seat: PlayerId }> {
  const msg = new Listeners<[Msg]>();
  const closed = new Listeners<[]>();
  const status = new Listeners<[LinkStatus]>();
  /** Messages that came while nobody listened (e.g. between the lobby and the duel screen). */
  const queue: Msg[] = [];
  let listeners = 0;
  let ws: WebSocket | null = null;
  let token: string | undefined;
  let open = true;
  let byUs = false;
  let attempt = 0;

  const end = () => {
    if (!open) return;
    open = false;
    closed.emit();
  };

  const link: OnlineLink = {
    send: (m) => {
      if (open && ws?.readyState === WebSocket.OPEN) ws.send(JSON.stringify(m));
    },
    onMessage: (fn) => {
      listeners++;
      const off = msg.add(fn);
      if (queue.length) setTimeout(() => queue.splice(0).forEach((m) => msg.emit(m)), 0);
      return () => {
        listeners--;
        off();
      };
    },
    onClose: (fn) => closed.add(fn),
    onStatus: (fn) => status.add(fn),
    close: () => {
      byUs = true;
      ws?.close(1000);
      end();
    },
  };

  return new Promise((resolve, reject) => {
    let first = true;
    const fail = (e: Error) => {
      first = false;
      byUs = true;
      ws?.close();
      open = false;
      reject(e);
    };
    const timer = setTimeout(
      () =>
        fail(
          new OnlineError(
            tr("Nie udało się połączyć z serwerem gry.", "Couldn't connect to the game server."),
          ),
        ),
      OPEN_TIMEOUT,
    );

    const connect = () => {
      const s = make(wsUrl());
      ws = s;
      s.onopen = () =>
        s.send(JSON.stringify({ t: "join", v: PROTOCOL, code, token, ...hello } satisfies Msg));
      s.onmessage = (e) => {
        let m: Msg | null = null;
        try {
          m = asMsg(JSON.parse(String(e.data)));
        } catch {
          return;
        }
        if (!m) return;
        if (m.t === "joined") {
          token = m.token;
          attempt = 0;
          if (first) {
            first = false;
            clearTimeout(timer);
            resolve({ link, seat: m.seat });
          } else status.emit("online");
          return;
        }
        if (m.t === "refuse") {
          clearTimeout(timer);
          if (first) return fail(new OnlineError(m.reason));
          // coming back failed (the room is gone): give up
          byUs = true;
          return end();
        }
        if (listeners) msg.emit(m);
        else queue.push(m);
      };
      s.onclose = () => {
        if (ws !== s || byUs || !open) return;
        if (first) {
          clearTimeout(timer);
          return fail(
            new OnlineError(
              tr("Nie udało się połączyć z serwerem gry.", "Couldn't connect to the game server."),
            ),
          );
        }
        if (!token || attempt >= RETRY_MS.length) return end();
        status.emit("reconnecting");
        setTimeout(() => open && !byUs && connect(), RETRY_MS[attempt++]);
      };
    };
    connect();
  });
}
