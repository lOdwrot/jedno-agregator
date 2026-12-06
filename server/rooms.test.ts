import { describe, expect, it } from "vitest";
import { dispatch } from "../src/features/games/soul/engine/actions";
import type { Game } from "../src/features/games/soul/engine/state";
import { deckList, newProfile } from "../src/features/games/soul/collection/profile";
import { hashGame, PROTOCOL, type Msg } from "../src/features/games/soul/pvp/protocol";
import { RoomStore, type Conn } from "./rooms";

const deck = deckList(newProfile());

class FakeConn implements Conn {
  got: Msg[] = [];
  closed = false;
  send(m: Msg) {
    this.got.push(JSON.parse(JSON.stringify(m)) as Msg);
  }
  close() {
    this.closed = true;
  }
  last<T extends Msg["t"]>(t: T) {
    return this.got.filter((m): m is Extract<Msg, { t: T }> => m.t === t).at(-1);
  }
}

function setup() {
  let t = 0;
  const store = new RoomStore(() => t, { grace: 1000, idle: 5000 });
  const room = store.create();
  const a = new FakeConn();
  const b = new FakeConn();
  const join = (c: Conn, name: string, token?: string) =>
    store.receive(c, { t: "join", v: PROTOCOL, code: room.code, name, deck, token });
  return { store, room, a, b, join, tick: (ms: number) => (t += ms) };
}

/** Both keep their opening hand → the game is in the setup phase. */
function pastOpening(s: ReturnType<typeof setup>) {
  s.store.receive(s.a, { t: "act", a: { type: "ready" } });
  s.store.receive(s.b, { t: "act", a: { type: "ready" } });
}

describe("RoomStore", () => {
  it("seats two players and deals the same game to both", () => {
    const s = setup();
    s.join(s.a, "Ania");
    expect(s.a.last("joined")?.seat).toBe("me");
    expect(s.a.last("start")).toBeUndefined();
    s.join(s.b, "Bartek");
    expect(s.b.last("joined")?.seat).toBe("ai");
    const start = s.a.last("start")!;
    expect(start.game.pvp?.names).toEqual({ me: "Ania", ai: "Bartek" });
    expect(s.b.last("start")?.game).toEqual(start.game);
    expect(s.store.status().rooms).toMatchObject({ total: 1, playing: 1 });
  });

  it("applies moves on the server and broadcasts them with a checksum", () => {
    const s = setup();
    s.join(s.a, "A");
    s.join(s.b, "B");
    let g: Game = s.a.last("start")!.game;
    // the guest cannot speak for the host's seat
    s.store.receive(s.b, { t: "act", a: { type: "ready", pid: "me" } });
    g = dispatch(g, { type: "ready", pid: "ai" });
    const apply = s.a.last("apply")!;
    expect(apply).toMatchObject({ n: 1, a: { type: "ready", pid: "ai" }, h: hashGame(g) });
    expect(s.b.last("apply")).toEqual(apply);
    expect(s.room.game).toEqual(g);
  });

  it("ignores moves out of turn and illegal ones", () => {
    const s = setup();
    s.join(s.a, "A");
    s.join(s.b, "B");
    pastOpening(s);
    const before = s.room.n;
    s.store.receive(s.a, { t: "act", a: { type: "endTurn" } });
    s.store.receive(s.b, { t: "act", a: { type: "endTurn" } });
    expect(s.room.n).toBe(before);
  });

  it("refuses a wrong version, an unknown code and a third player", () => {
    const s = setup();
    const c = new FakeConn();
    s.store.receive(c, { t: "join", v: 1, code: s.room.code, name: "x", deck });
    expect(c.last("refuse")).toBeDefined();
    const d = new FakeConn();
    s.store.receive(d, { t: "join", v: PROTOCOL, code: "abcd", name: "x", deck });
    expect(d.last("refuse")?.reason).toMatch(/Nie ma gry/);
    s.join(s.a, "A");
    s.join(s.b, "B");
    const e = new FakeConn();
    s.join(e, "C");
    expect(e.last("refuse")?.reason).toMatch(/dwóch graczy/);
  });

  it("keeps the seat after a dropped connection and sends the state back", () => {
    const s = setup();
    s.join(s.a, "A");
    s.join(s.b, "B");
    pastOpening(s);
    const token = s.b.last("joined")!.token;
    s.store.leave(s.b);
    expect(s.a.last("away")).toBeDefined();
    const b2 = new FakeConn();
    s.join(b2, "B", token);
    expect(b2.last("joined")?.seat).toBe("ai");
    expect(b2.last("state")).toMatchObject({ n: s.room.n, game: s.room.game });
    expect(s.a.last("back")).toBeDefined();
  });

  it("deals a rematch when both ask for it after the game", () => {
    const s = setup();
    s.join(s.a, "A");
    s.join(s.b, "B");
    s.room.game = { ...s.room.game!, phase: "over", winner: "me" };
    s.store.receive(s.a, { t: "rematch" });
    expect(s.b.last("rematch")).toBeDefined();
    expect(s.room.games).toBe(1);
    s.store.receive(s.b, { t: "rematch" });
    expect(s.room.games).toBe(2);
    expect(s.room.game?.phase).toBe("opening");
    expect(s.a.got.filter((m) => m.t === "start")).toHaveLength(2);
  });

  it("closes the room when both players leave", () => {
    const s = setup();
    s.join(s.a, "A");
    s.join(s.b, "B");
    s.store.receive(s.a, { t: "bye" });
    expect(s.b.last("bye")).toBeDefined();
    expect(s.store.get(s.room.code)).toBeDefined();
    s.store.receive(s.b, { t: "bye" });
    expect(s.store.get(s.room.code)).toBeUndefined();
  });

  it("closes the room once dropped players don't come back in time", () => {
    const s = setup();
    s.join(s.a, "A");
    s.join(s.b, "B");
    s.store.leave(s.a);
    s.store.leave(s.b);
    s.tick(500);
    s.store.sweep();
    expect(s.store.get(s.room.code)).toBeDefined();
    s.tick(1000);
    s.store.sweep();
    expect(s.store.get(s.room.code)).toBeUndefined();
  });

  it("closes a room nobody joined after the idle time", () => {
    const s = setup();
    s.tick(6000);
    s.store.sweep();
    expect(s.store.status().rooms.total).toBe(0);
  });
});
