/** Online: take a seat in a server room, then wait until the server deals the first game. */
import type { DeckList } from "../engine/state";
import { cleanName } from "./protocol";
import type { Session } from "./session";
import { connectRoom, type OnlineLink } from "./wsLink";
import { cleanSleeve } from "../sleeves/catalog";
import { tr } from "../i18n/lang";

export interface Seated {
  link: OnlineLink;
  /** Resolves when both players sit and the server dealt; rejects if the connection is lost. */
  started: Promise<Session>;
}

export async function sitDown(
  code: string,
  name: string,
  deck: DeckList,
  sleeve?: string,
): Promise<Seated> {
  const { link, seat } = await connectRoom(code, {
    name: cleanName(name, tr("Gracz", "Player")),
    deck,
    sleeve,
  });
  const role = seat === "me" ? "host" : "guest";
  const started = new Promise<Session>((resolve, reject) => {
    const off = link.onMessage((m) => {
      if (m.t !== "start") return;
      done();
      const names = m.game.pvp?.names ?? {
        me: tr("Gracz 1", "Player 1"),
        ai: tr("Gracz 2", "Player 2"),
      };
      const sleeves = { me: cleanSleeve(m.sleeves?.me), ai: cleanSleeve(m.sleeves?.ai) };
      resolve({ role, link, game: m.game, names, sleeves, server: true });
    });
    const offClose = link.onClose(() => {
      done();
      reject(new Error(tr("Połączenie zostało przerwane.", "The connection was lost.")));
    });
    const done = () => (off(), offClose());
  });
  return { link, started };
}
