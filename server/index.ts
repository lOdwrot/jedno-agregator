/**
 * Online duel server of "Walka o duszę" (deployed on Render: `npm run server`).
 *
 * REST (JSON, CORS open):
 *   GET  /api/status        — is the server up + numbers about the active rooms
 *   POST /api/rooms         — a new room → { code }
 *   GET  /api/rooms/:code   — does the room exist, how many seats are free
 * WebSocket /ws            — the game itself (`join`, then `act`/`rematch`/`bye`, see `rooms.ts`)
 *
 * Rooms and games live in memory: a restart (deploy, Render putting the free instance to sleep)
 * forgets them — only when nobody is playing, because an open WebSocket keeps the instance awake.
 */
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { WebSocketServer, type WebSocket } from "ws";
import { setLang } from "../src/features/games/soul/i18n/lang";
import { asMsg, PROTOCOL } from "../src/features/games/soul/pvp/protocol";
import { RoomStore, type Conn } from "./rooms";

// log lines the server writes (sent only on a resync) are Polish, like the site
setLang("pl");

const PORT = Number(process.env.PORT) || 8787;
const MAX_MESSAGE = 256 * 1024;
const store = new RoomStore();

function json(res: ServerResponse, status: number, body: unknown) {
  res.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "access-control-allow-origin": "*",
    "access-control-allow-methods": "GET, POST, OPTIONS",
    "access-control-allow-headers": "content-type",
    "cache-control": "no-store",
  });
  res.end(status === 204 ? undefined : JSON.stringify(body));
}

function route(req: IncomingMessage, res: ServerResponse) {
  const url = new URL(req.url ?? "/", "http://x");
  const path = url.pathname.replace(/\/+$/, "") || "/";
  if (req.method === "OPTIONS") return json(res, 204, null);
  if (req.method === "GET" && (path === "/" || path === "/api/status"))
    return json(res, 200, store.status());
  if (req.method === "POST" && path === "/api/rooms") {
    req.resume(); // the body is not needed
    const room = store.create();
    console.log(`room ${room.code} created`);
    return json(res, 201, { code: room.code, protocol: PROTOCOL });
  }
  const m = /^\/api\/rooms\/(\d{4})$/.exec(path);
  if (req.method === "GET" && m) {
    const room = store.get(m[1]!);
    if (!room) return json(res, 404, { exists: false });
    return json(res, 200, { exists: true, open: store.openSeats(room), playing: !!room.game });
  }
  json(res, 404, { error: "not found" });
}

const http = createServer(route);
const wss = new WebSocketServer({ server: http, path: "/ws", maxPayload: MAX_MESSAGE });
const alive = new WeakSet<WebSocket>();

wss.on("connection", (ws) => {
  alive.add(ws);
  const conn: Conn = {
    send: (m) => ws.readyState === ws.OPEN && ws.send(JSON.stringify(m)),
    close: () => ws.close(1000),
  };
  ws.on("pong", () => alive.add(ws));
  ws.on("message", (raw) => {
    let data: unknown;
    try {
      data = JSON.parse(String(raw));
    } catch {
      return;
    }
    const m = asMsg(data);
    if (!m) return;
    try {
      store.receive(conn, m);
    } catch (e) {
      console.error("message failed", e);
    }
  });
  ws.on("close", () => store.leave(conn));
  ws.on("error", () => ws.terminate());
});

// dead connections (phone went to sleep…) are dropped; pings also keep proxies from closing idle sockets
setInterval(() => {
  for (const ws of wss.clients) {
    if (!alive.has(ws)) {
      ws.terminate();
      continue;
    }
    alive.delete(ws);
    ws.ping();
  }
}, 25_000);
setInterval(() => store.sweep(), 10_000);

http.listen(PORT, () => console.log(`walka-o-dusze server on :${PORT}`));
