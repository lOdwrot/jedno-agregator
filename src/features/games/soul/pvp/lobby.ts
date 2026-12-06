/** Shared bits of the multiplayer lobby panels (WebRTC and online). */
import { tr } from "../i18n/lang";

export type Phase =
  | { k: "idle" }
  | { k: "opening" }
  | { k: "hosting"; code: string }
  | { k: "joining" }
  | { k: "dealing" };

export type LobbyError = { where: "host" | "join"; text: string } | null;

export const isCode = (s: string) => /^\d{4}$/.test(s);
export const codeError = () => tr("Kod gry to 4 cyfry.", "The game code is 4 digits.");
export const errorText = (e: unknown) =>
  e instanceof Error ? e.message : tr("Coś poszło nie tak.", "Something went wrong.");
