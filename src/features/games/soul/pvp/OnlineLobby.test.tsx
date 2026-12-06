import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ToastProvider } from "@/ui";
import { RoomStore, type Conn } from "../../../../../server/rooms";
import { SoulGame } from "../SoulGame";
import { Listeners } from "./link";
import { PROTOCOL, type Msg } from "./protocol";
import type { OnlineLink } from "./wsLink";

// the real room logic of the server, in memory: REST calls and WebSockets are replaced by direct calls
const srv = vi.hoisted(() => ({ store: null as unknown as RoomStore }));
const later = (fn: () => void) => setTimeout(fn, 0);
// leaving the duel scrolls the hub back to the tabs
Element.prototype.scrollIntoView = () => undefined;

vi.mock("./online", async (orig) => ({
  ...(await orig<typeof import("./online")>()),
  wakeServer: async () => srv.store.status(),
  createRoom: async () => srv.store.create().code,
  checkRoom: async (code: string) => {
    if (!srv.store.get(code)) throw new Error("Nie ma gry o takim kodzie.");
  },
}));

vi.mock("./wsLink", () => ({
  connectRoom: (code: string, hello: Omit<Extract<Msg, { t: "join" }>, "t" | "v" | "code">) => {
    const msg = new Listeners<[Msg]>();
    const closed = new Listeners<[]>();
    const queue: Msg[] = [];
    let listening = 0;
    let joined: (m: Extract<Msg, { t: "joined" }>) => void = () => undefined;
    const conn: Conn = {
      send: (m) =>
        later(() => {
          if (m.t === "joined") joined(m);
          else if (listening) msg.emit(m);
          else queue.push(m);
        }),
      close: () => later(() => closed.emit()),
    };
    const link: OnlineLink = {
      send: (m) => later(() => srv.store.receive(conn, m)),
      onMessage: (fn) => {
        listening++;
        const off = msg.add(fn);
        if (queue.length) later(() => queue.splice(0).forEach((m) => msg.emit(m)));
        return () => {
          listening--;
          off();
        };
      },
      onClose: (fn) => closed.add(fn),
      onStatus: () => () => undefined,
      close: () => srv.store.leave(conn),
    };
    return new Promise((resolve) => {
      joined = (m) => resolve({ link, seat: m.seat });
      srv.store.receive(conn, { t: "join", v: PROTOCOL, code, ...hello });
    });
  },
}));

const app = (label: string) => (
  <div aria-label={label} role="group">
    <MemoryRouter>
      <ToastProvider>
        <SoulGame />
      </ToastProvider>
    </MemoryRouter>
  </div>
);

describe("multiplayer (online, game server)", () => {
  beforeEach(() => {
    localStorage.clear();
    srv.store = new RoomStore();
  });

  it("shows the server status and refuses an unknown room", async () => {
    render(app("gość"));
    await userEvent.click(screen.getByRole("tab", { name: "Multiplayer" }));
    expect(await screen.findByText("Serwer gry gotowy")).toBeInTheDocument();
    await userEvent.type(screen.getByRole("textbox", { name: "Kod gry" }), "4321");
    await userEvent.click(screen.getByRole("button", { name: "Dołącz" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Nie ma gry o takim kodzie.");
  });

  it("creates a room through the server, the rival joins and both play the server's game", async () => {
    render(
      <>
        {app("gospodarz")}
        {app("gość")}
      </>,
    );
    const [hostApp, guestApp] = [
      within(screen.getByRole("group", { name: "gospodarz" })),
      within(screen.getByRole("group", { name: "gość" })),
    ];
    for (const [a, name] of [
      [hostApp, "Ania"],
      [guestApp, "Bartek"],
    ] as const) {
      await userEvent.click(a.getByRole("tab", { name: "Multiplayer" }));
      await userEvent.type(a.getByRole("textbox", { name: /Twoje imię/ }), name);
    }
    await userEvent.click(hostApp.getByRole("button", { name: "Załóż grę" }));
    const label = await hostApp.findByLabelText(/^Kod gry: \d \d \d \d$/);
    const code = label.textContent!;
    expect(srv.store.status().rooms.waiting).toBe(1);
    await userEvent.type(guestApp.getByRole("textbox", { name: "Kod gry" }), code);
    await userEvent.click(guestApp.getByRole("button", { name: "Dołącz" }));

    const hostDuel = within(await hostApp.findByRole("region", { name: "Pojedynek z: Bartek" }));
    const guestDuel = within(await guestApp.findByRole("region", { name: "Pojedynek z: Ania" }));
    expect(hostDuel.getAllByRole("button", { name: /Twoja karta w ręce/ })).toHaveLength(7);
    expect(guestDuel.getAllByRole("button", { name: /Twoja karta w ręce/ })).toHaveLength(7);
    // the moves go through the server: both keep their hands, the server throws the coin
    await userEvent.click(guestDuel.getByRole("button", { name: /Gram tymi kartami/ }));
    expect(await guestDuel.findByText(/Czekaj, aż rywal zdecyduje/)).toBeInTheDocument();
    await userEvent.click(hostDuel.getByRole("button", { name: /Gram tymi kartami/ }));
    expect(
      await hostDuel.findByText(/Idziesz (pierwszy|drugi)|Rywal wygrał rzut/),
    ).toBeInTheDocument();
    const room = srv.store.get(code)!;
    expect(room.game?.phase).toBe("setup");
    expect(room.n).toBe(2);

    // leaving: the rival is told; once both left the room is closed
    await userEvent.click(hostDuel.getByRole("button", { name: /Opuść pojedynek/ }));
    expect(await guestDuel.findByText("Ania opuszcza pojedynek.")).toBeInTheDocument();
    await userEvent.click(guestDuel.getByRole("button", { name: "Wróć do menu" }));
    await vi.waitFor(() => expect(srv.store.get(code)).toBeUndefined());
  });
});
