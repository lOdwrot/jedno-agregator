/** What the laboratory is "doing" while the deck is computed — one line every few seconds. */
import type { ForgePhase } from "./forge";
import { getLang, tr } from "../i18n/lang";

export const PHASE_LABEL: Record<ForgePhase, string> = {
  scout: "Rekonesans: stare talie Otchłani grają z Twoją",
  climb: "Szlifowanie: karta po karcie, symulacja po symulacji",
  verify: "Ostatnie testy na świeżo potasowanych kartach",
  done: "Talia gotowa",
};

export const QUIPS: Record<Exclude<ForgePhase, "done">, readonly string[]> = {
  scout: [
    "Przeglądam Twoją talię… o, znowu ten Kleryk.",
    "Wyciągam z szafy stare talie Rady Otchłani.",
    "Chochliki tasują karty ogonami. Wolno, ale dokładnie.",
    "Pytam Tron Bestii, czy pożyczy parę kart. Nie pożyczył, ale skopiowałem.",
    "Rozgrzewam piec laboratoryjny do 666°C.",
    "Liczę Twoje Łaski. Dwa razy, bo za pierwszym razem wyszło za dużo.",
  ],
  climb: [
    "Wymieniam Pokusę na Pokusę. Bardzo naukowo.",
    "Sprawdzam, czy Legion zmieści się w talii. Jest ich wielu.",
    "Liczę, jak często dobierzesz Kandydata na papieża. Wynik: za rzadko.",
    "Belzebub domaga się podwyżki za udział w symulacjach.",
    "Kalibruję poziom zniechęcenia…",
    "Algorytm podpowiada: „Klientom, którzy kupili Proboszcza, polecamy…”",
    "Uczę Duszka Marazmu wstawać przed południem. Bez skutku.",
    "Lewiatan oblał test kompatybilności. Szukam zastępstwa.",
    "Doktorant z Otchłani pisze z tego pracę magisterską.",
    "Przesiewam talię przez sito. Zostają same najmocniejsze.",
    "Symulowany Ty właśnie przegrał. Nie bierz tego do siebie.",
    "Mutacja numer kolejny. Nikomu nie mów, to tajemnica laboratorium.",
    "Fałszywy Prorok przepowiada wynik. Zgadł… chyba.",
    "Wyrzucam karty, które przegrywają. Bez sentymentów.",
    "Rysuję wykres skuteczności. Rośnie. Jak rachunek za prąd w Otchłani.",
  ],
  verify: [
    "Sprawdzam, czy to nie był fart. Diabeł tkwi w szczegółach.",
    "Tasuję od nowa i gram jeszcze raz. Tak dla pewności.",
    "Podpisuję cyrograf z generatorem liczb losowych.",
    "Ostatnie poprawki: pudruję rogi Lucyferowi.",
  ],
};

const PHASE_LABEL_EN: Record<ForgePhase, string> = {
  scout: "Reconnaissance: old Abyss decks play against yours",
  climb: "Fine-tuning: card by card, simulation by simulation",
  verify: "Final tests on freshly shuffled cards",
  done: "Deck ready",
};
for (const k of Object.keys(PHASE_LABEL) as ForgePhase[]) {
  const pl = PHASE_LABEL[k];
  Object.defineProperty(PHASE_LABEL, k, { get: () => tr(pl, PHASE_LABEL_EN[k]), enumerable: true });
}

const QUIPS_EN: Record<Exclude<ForgePhase, "done">, readonly string[]> = {
  scout: [
    "Looking through your deck… oh, that Seminarian again.",
    "Pulling the Abyss Council's old decks out of the wardrobe.",
    "The imps shuffle the cards with their tails. Slowly, but thoroughly.",
    "Asking the Throne of the Beast to lend a few cards. It didn't, but I copied them.",
    "Heating the lab furnace to 666°C.",
    "Counting your Graces. Twice, because the first time there were too many.",
  ],
  climb: [
    "Swapping a Temptation for a Temptation. Very scientific.",
    "Checking whether Legion fits in the deck. There are many of them.",
    "Calculating how often you'll draw the Papal Candidate. Result: too rarely.",
    "Beelzebub demands a raise for taking part in the simulations.",
    "Calibrating the level of discouragement…",
    "The Algorithm suggests: “Customers who bought the Parish Priest also liked…”",
    "Teaching the Sprite of Apathy to get up before noon. No luck.",
    "Leviathan failed the compatibility test. Looking for a replacement.",
    "A doctoral student from the Abyss is writing a thesis on this.",
    "Sifting the deck. Only the strongest stay.",
    "Simulated you just lost. Don't take it personally.",
    "Mutation number whatever. Don't tell anyone, it's a lab secret.",
    "The False Prophet predicts the result. He guessed… probably.",
    "Throwing out the cards that lose. No sentiment.",
    "Drawing an effectiveness chart. It's rising. Like the Abyss's electricity bill.",
  ],
  verify: [
    "Checking it wasn't luck. The devil is in the details.",
    "Shuffling again and playing once more. Just to be sure.",
    "Signing a pact with the random number generator.",
    "Final touches: powdering Lucifer's horns.",
  ],
};

/** The `i`-th line of a phase (cycles). */
export const quip = (phase: ForgePhase, i: number) => {
  if (phase === "done")
    return tr(
      "Talia jest gotowa. Laboratorium życzy… no, nie powodzenia.",
      "The deck is ready. The laboratory wishes you… well, not good luck.",
    );
  const list = (getLang() === "en" ? QUIPS_EN : QUIPS)[phase];
  return list[i % list.length]!;
};
