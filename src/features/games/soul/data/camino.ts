import type { CardDef } from "./types";

/** The pilgrims of the Way of St. James — Pielgrzym Camino gathers on the bench, Św. Jakub grows stronger
 *  with every one of them, and the places / items of the Camino reward a deck built around them. */
export const PILGRIM = "peregrino";
export const JAMES = "jakub";
/** Cards counted as "on the Camino" by the places and Botafumeiro. */
export const CAMINO_WALKERS = [PILGRIM, JAMES] as const;

/** Every card of the Camino set (booster pack "Szlak Jakubowy"). */
export const CAMINO_IDS = new Set([
  PILGRIM,
  JAMES,
  "camino",
  "compostela",
  "botafumeiro",
  "albergue",
]);

export const CAMINO_CARDS: CardDef[] = [
  {
    id: PILGRIM,
    kind: "character",
    side: "parish",
    name: "Pielgrzym Camino",
    emoji: "🐚",
    rarity: "common",
    subtitle: "z muszlą przy plecaku",
    hp: 70,
    element: "sluzba",
    weakness: "lenistwo",
    retreat: 1,
    souls: 1,
    attacks: [
      {
        name: "Buen Camino!",
        cost: 1,
        damage: 10,
        text: "+10 za każdego innego Pielgrzyma Camino w Twojej grze.",
        effects: [{ k: "perAlly", ids: [PILGRIM], n: 10 }],
      },
      {
        name: "Etap 30 km",
        cost: 2,
        damage: 30,
        text: "+30, jeśli Św. Jakub Apostoł jest w Twojej grze.",
        effects: [{ k: "perAlly", ids: [JAMES], n: 30, max: 1 }],
      },
    ],
    flavor:
      "Wyszedł z Saint-Jean-Pied-de-Port z 12-kilogramowym plecakiem. Do Santiago doniósł 6. Reszta to były „rzeczy na wszelki wypadek”.",
  },
  {
    id: JAMES,
    kind: "character",
    side: "parish",
    name: "Św. Jakub Apostoł",
    emoji: "🐚",
    rarity: "legendary",
    subtitle: "Syn Gromu, patron pielgrzymów",
    hp: 130,
    element: "slowo",
    weakness: "pycha",
    retreat: 2,
    souls: 2,
    ability: {
      name: "Patron pielgrzymów",
      text: "Działa także z ławki: każdy Twój Pielgrzym Camino ma +30 wytrwałości.",
      effect: { k: "allyHp", ids: [PILGRIM], n: 30 },
    },
    attacks: [
      {
        name: "Do krańców ziemi",
        cost: 1,
        damage: 20,
        text: "Dobierz 1 kartę.",
        effects: [{ k: "draw", n: 1 }],
      },
      {
        name: "Syn Gromu",
        cost: 3,
        damage: 50,
        text: "+30 za każdego Pielgrzyma Camino w Twojej grze.",
        effects: [{ k: "perAlly", ids: [PILGRIM], n: 30 }],
      },
    ],
    flavor:
      "Z Jezusem na górze Tabor, w Ogrodzie Oliwnym i… na każdym kamieniu milowym z muszlą od Pirenejów do Finisterry.",
  },
  {
    id: "camino",
    kind: "place",
    side: "parish",
    name: "Camino de Santiago",
    emoji: "🥾",
    rarity: "rare",
    text: "Pielgrzymi Camino i Św. Jakub Apostoł (także rywala) zadają +20 obrażeń i wycofują się bez kosztu.",
    effect: {
      k: "place",
      allies: { ids: CAMINO_WALKERS, attackBonus: 20, freeRetreat: true },
    },
    flavor:
      "Żółte strzałki prowadzą przez 800 km. Każdy pielgrzym i tak raz skręci w złą stronę — za kawą.",
  },
  {
    id: "compostela",
    kind: "place",
    side: "parish",
    name: "Katedra Santiago de Compostela",
    emoji: "⛪",
    rarity: "legendary",
    text: "Pielgrzymi Camino i Św. Jakub Apostoł (także rywala) mają +30 wytrwałości i na koniec tury swojego gracza odzyskują 20 wytrwałości.",
    effect: {
      k: "place",
      allies: { ids: CAMINO_WALKERS, hp: 30, endHeal: 20 },
    },
    flavor:
      "Kto przejdzie przez Portyk Chwały, zapomina o pęcherzach. Na chwilę. Potem przypominają mu schody do grobu Apostoła.",
  },
  {
    id: "botafumeiro",
    kind: "item",
    side: "parish",
    name: "Botafumeiro",
    emoji: "🪔",
    rarity: "rare",
    text: "Każda Twoja postać odzyskuje 20 wytrwałości, +10 za każdego Pielgrzyma Camino i Św. Jakuba Apostoła w Twojej grze. Usuń wszystkie stany z aktywnej postaci.",
    effect: { k: "censer", n: 20, per: 10, ids: CAMINO_WALKERS },
    flavor:
      "53 kilo srebra i kadzidła, 8 tiraboleiros i lot pod sklepieniem z prędkością 68 km/h. Ponoć kiedyś był po to, by zagłuszyć zapach pielgrzymów.",
  },
  {
    id: "albergue",
    kind: "supporter",
    side: "parish",
    name: "Nocleg w Albergue de Peregrinos",
    emoji: "🛏️",
    rarity: "uncommon",
    text: "Połóż na swojej ławce do 2 Pielgrzymów Camino z talii. Potem dobierz 1 kartę za każdego Pielgrzyma Camino w Twojej grze.",
    effect: { k: "gather", ids: [PILGRIM], n: 2 },
    flavor:
      "Piętrowe łóżka, 40 śpiworów, jeden prysznic i chór chrapiących w sześciu językach. Najlepszy nocleg w życiu.",
  },
];
