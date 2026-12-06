/**
 * Rooms of the online duel server. The server holds the one true game: browsers send `act`, the
 * room runs the same deterministic engine and broadcasts `apply` (n-th move + checksum); browsers
 * replay it and ask for `state` if their copy ever differs. Pure of any network code — a `Conn`
 * is anything that can take a message, so it is unit-tested without sockets.
 */
import { actorOf, dispatch, type Action } from "../src/features/games/soul/engine/actions";
import {
  other,
  type DeckList,
  type Game,
  type PlayerId,
} from "../src/features/games/soul/engine/state";
import {
  cleanName,
  hashGame,
  PROTOCOL,
  validDeck,
  type Msg,
} from "../src/features/games/soul/pvp/protocol";
import { newPvpGame } from "../src/features/games/soul/pvp/session";
import { cleanSleeve } from "../src/features/games/soul/sleeves/catalog";

export interface Conn {
  send(m: Msg): void;
  close(): void;
}

interface Seat {
  name: string;
  deck: DeckList;
  sleeve: string;
  token: string;
  conn: Conn | null;
  /** Left for good ("bye"). */
  left: boolean;
  /** When the connection dropped (it may still come back with the token). */
  awaySince: number | null;
  rematch: boolean;
}

export interface Room {
  code: string;
  createdAt: number;
  lastActivity: number;
  seats: Partial<Record<PlayerId, Seat>>;
  game: Game | null;
  /** Moves applied in the current game. */
  n: number;
  /** Games dealt in this room (1 + rematches). */
  games: number;
}

export interface RoomTimes {
  /** A dropped connection keeps its seat this long. */
  grace: number;
  /** A room nobody sat down in (or whose creator waits alone) closes after this. */
  idle: number;
}

const DEFAULT_TIMES: RoomTimes = { grace: 2 * 60_000, idle: 30 * 60_000 };
const SEATS: PlayerId[] = ["me", "ai"];

const isOver = (g: Game | null) => !!g && g.phase === "over";

export class RoomStore {
  private rooms = new Map<string, Room>();
  private seatOf = new Map<Conn, { room: Room; seat: PlayerId }>();
  readonly startedAt: number;

  constructor(
    private now: () => number = Date.now,
    private times: RoomTimes = DEFAULT_TIMES,
  ) {
    this.startedAt = now();
  }

  /** REST: a new empty room with a free 4-digit code. */
  create(): Room {
    let code = "";
    for (let i = 0; i < 1000 && (!code || this.rooms.has(code)); i++)
      code = String(Math.floor(Math.random() * 10000)).padStart(4, "0");
    if (this.rooms.has(code)) throw new Error("no free room codes");
    const t = this.now();
    const room: Room = {
      code,
      createdAt: t,
      lastActivity: t,
      seats: {},
      game: null,
      n: 0,
      games: 0,
    };
    this.rooms.set(code, room);
    return room;
  }

  get(code: string): Room | undefined {
    return this.rooms.get(code);
  }

  /** Free seats a newcomer could take. */
  openSeats(room: Room): number {
    return SEATS.filter((s) => !room.seats[s]).length;
  }

  /** Every message from a WebSocket goes through here. */
  receive(conn: Conn, m: Msg) {
    if (m.t === "join") return this.join(conn, m);
    const at = this.seatOf.get(conn);
    if (!at) return;
    const { room, seat } = at;
    room.lastActivity = this.now();
    if (m.t === "act") this.act(room, seat, m.a);
    else if (m.t === "resync" && room.game) conn.send({ t: "state", n: room.n, game: room.game });
    else if (m.t === "rematch") this.rematch(room, seat);
    else if (m.t === "bye") this.leave(conn, true);
  }

  /** The WebSocket closed (`bye` = the player left on purpose). */
  leave(conn: Conn, bye = false) {
    const at = this.seatOf.get(conn);
    if (!at) return;
    this.seatOf.delete(conn);
    const { room, seat } = at;
    const s = room.seats[seat];
    if (!s || s.conn !== conn) return;
    s.conn = null;
    if (bye) s.left = true;
    else s.awaySince = this.now();
    room.lastActivity = this.now();
    this.toRival(room, seat, { t: bye ? "bye" : "away" });
    if (bye) conn.close();
    if (this.empty(room)) this.close(room);
  }

  /** Closes rooms whose players are gone (called every few seconds). */
  sweep() {
    const t = this.now();
    for (const room of this.rooms.values()) {
      for (const s of Object.values(room.seats))
        if (s && !s.conn && !s.left && s.awaySince !== null && t - s.awaySince > this.times.grace)
          s.left = true;
      const waiting = !room.seats.me || !room.seats.ai;
      if (this.empty(room) || (waiting && t - room.lastActivity > this.times.idle))
        this.close(room);
    }
  }

  status() {
    const t = this.now();
    const rooms = [...this.rooms.values()].map((r, i) => {
      const seats = SEATS.map((s) => r.seats[s]);
      return {
        room: i + 1,
        state: !r.game ? "waiting" : isOver(r.game) ? "finished" : "playing",
        players: seats.filter(Boolean).length,
        connected: seats.filter((s) => s?.conn).length,
        games: r.games,
        moves: r.n,
        turn: r.game?.turnNo ?? null,
        ageSec: Math.round((t - r.createdAt) / 1000),
        idleSec: Math.round((t - r.lastActivity) / 1000),
      };
    });
    const count = (s: string) => rooms.filter((r) => r.state === s).length;
    return {
      ok: true,
      service: "walka-o-dusze",
      protocol: PROTOCOL,
      startedAt: new Date(this.startedAt).toISOString(),
      uptimeSec: Math.round((t - this.startedAt) / 1000),
      rooms: {
        total: rooms.length,
        waiting: count("waiting"),
        playing: count("playing"),
        finished: count("finished"),
      },
      playersOnline: rooms.reduce((a, r) => a + r.connected, 0),
      list: rooms,
    };
  }

  // —— internals ——

  private join(conn: Conn, m: Extract<Msg, { t: "join" }>) {
    const refuse = (reason: string) => {
      conn.send({ t: "refuse", reason });
      conn.close();
    };
    if (m.v !== PROTOCOL)
      return refuse("Masz inną wersję gry niż serwer — odśwież stronę i spróbuj ponownie.");
    const room = this.rooms.get(String(m.code));
    if (!room) return refuse("Nie ma gry o takim kodzie. Sprawdź cyfry i czy rywal nadal czeka.");
    if (this.seatOf.has(conn)) return;
    room.lastActivity = this.now();

    // coming back after a dropped connection
    const back = m.token ? SEATS.find((s) => room.seats[s]?.token === m.token) : undefined;
    if (back) {
      const s = room.seats[back]!;
      if (s.left) return refuse("Ta gra już się skończyła.");
      if (s.conn) {
        this.seatOf.delete(s.conn);
        s.conn.close();
      }
      s.conn = conn;
      s.awaySince = null;
      this.seatOf.set(conn, { room, seat: back });
      conn.send({ t: "joined", seat: back, token: s.token });
      if (room.game) conn.send({ t: "state", n: room.n, game: room.game });
      this.toRival(room, back, { t: "back" });
      return;
    }

    const seat = SEATS.find((s) => !room.seats[s]);
    if (!seat) return refuse("Ta gra ma już dwóch graczy.");
    if (!validDeck(m.deck))
      return refuse("Twoja talia nie spełnia zasad (50 kart, co najmniej 5 postaci podstawowych).");
    const token = crypto.randomUUID();
    room.seats[seat] = {
      name: cleanName(m.name, seat === "me" ? "Gracz 1" : "Gracz 2"),
      deck: m.deck,
      sleeve: cleanSleeve(m.sleeve),
      token,
      conn,
      left: false,
      awaySince: null,
      rematch: false,
    };
    this.seatOf.set(conn, { room, seat });
    conn.send({ t: "joined", seat, token });
    if (room.seats.me && room.seats.ai) this.deal(room);
  }

  private deal(room: Room) {
    const { me, ai } = room.seats;
    if (!me || !ai) return;
    room.game = newPvpGame({ me: me.deck, ai: ai.deck }, { me: me.name, ai: ai.name });
    room.n = 0;
    room.games++;
    me.rematch = ai.rematch = false;
    const sleeves = { me: me.sleeve, ai: ai.sleeve };
    this.broadcast(room, { t: "start", game: room.game, sleeves });
  }

  private act(room: Room, seat: PlayerId, a: Action) {
    const g = room.game;
    if (!g || !a || typeof a !== "object") return;
    // opening moves name their player — never someone else's
    if (a.type === "redraw" || a.type === "ready") a = { ...a, pid: seat };
    if (actorOf(g, a) !== seat) return;
    let next: Game;
    try {
      next = dispatch(g, a);
    } catch {
      return; // malformed move
    }
    if (next === g) return;
    room.game = next;
    this.broadcast(room, { t: "apply", n: ++room.n, a, h: hashGame(next) });
  }

  private rematch(room: Room, seat: PlayerId) {
    const s = room.seats[seat];
    const rival = room.seats[other(seat)];
    if (!s || !rival || rival.left || !isOver(room.game) || s.rematch) return;
    s.rematch = true;
    if (rival.rematch) this.deal(room);
    else this.toRival(room, seat, { t: "rematch" });
  }

  private broadcast(room: Room, m: Msg) {
    for (const s of SEATS) room.seats[s]?.conn?.send(m);
  }

  private toRival(room: Room, seat: PlayerId, m: Msg) {
    room.seats[other(seat)]?.conn?.send(m);
  }

  /** Nobody is connected and nobody can come back any more. */
  private empty(room: Room) {
    const seats = SEATS.map((s) => room.seats[s]).filter((s) => !!s);
    return seats.length > 0 && seats.every((s) => s.left);
  }

  private close(room: Room) {
    for (const s of SEATS) {
      const c = room.seats[s]?.conn;
      if (!c) continue;
      this.seatOf.delete(c);
      c.close();
    }
    this.rooms.delete(room.code);
  }
}
