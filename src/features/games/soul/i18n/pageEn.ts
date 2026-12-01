import type { GameInfo } from "../../catalog";

/** The game page around "Walka o duszę" (header, how to play, the verse) in English. */
export const SOUL_PAGE_EN: Pick<
  GameInfo,
  "title" | "accent" | "tagline" | "controls" | "verse" | "reflection" | "prayer"
> = {
  title: "Battle",
  accent: "for the Soul",
  tagline:
    "A card game against the spawn of Satan. Altar servers, grannies with rosaries, saints and popes from different ages against the Scrolling Devil, the Gossip Imp and the Leviathan of Pride. Collect cards from boosters and build your own deck!",
  controls: {
    touch:
      "Tap a card in your hand or on the table — you'll see its text and the available actions. Attacks and “End turn” are under your character.",
    keyboard:
      "Tab — move between cards and buttons, Enter or Space — choose, Esc — close the card.",
  },
  verse: { text: "Do not be overcome by evil, but overcome evil with good.", ref: "Rom 12:21" },
  reflection:
    "Evil rarely arrives with a bang. Usually it slips in trifles: “just a moment more”, “everybody does it”, “it's no big deal”. Whoever can call a temptation by its name has already won half the battle — and God wins the other half, if you let Him.",
  prayer:
    "Saint Michael the Archangel, defend us in battle. Lord, protect my soul and the souls of those close to me.",
};
