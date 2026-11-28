/** Buying and wearing sleeves — pure functions over the profile. */
import type { Profile } from "../collection/profile";
import { DEFAULT_SLEEVE, getSleeve, SLEEVES } from "./catalog";

/** Sleeves the player owns (the free ones always). */
export const ownsSleeve = (p: Profile, id: string): boolean =>
  getSleeve(id).id === id && (getSleeve(id).price === 0 || (p.sleeves ?? []).includes(id));

/** The sleeve on the player's cards (an unknown or unowned one falls back to the default). */
export const activeSleeve = (p: Profile): string =>
  p.sleeve && ownsSleeve(p, p.sleeve) ? p.sleeve : DEFAULT_SLEEVE;

export const canBuySleeve = (p: Profile, id: string): boolean =>
  SLEEVES.some((s) => s.id === id) && !ownsSleeve(p, id) && p.talents >= getSleeve(id).price;

/** Pays for a sleeve and puts it on right away (unchanged when it can't be bought). */
export function buySleeve(p: Profile, id: string): Profile {
  if (!canBuySleeve(p, id)) return p;
  return {
    ...p,
    talents: p.talents - getSleeve(id).price,
    sleeves: [...(p.sleeves ?? []), id],
    sleeve: id,
  };
}

export const wearSleeve = (p: Profile, id: string): Profile =>
  ownsSleeve(p, id) ? { ...p, sleeve: id } : p;
