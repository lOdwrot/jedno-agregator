/**
 * Card sleeves (koszulki): the back of every card of the player's deck. The basic ones are the
 * classic back (dove medallion) in another colour, drawn by the game; the premium ones are TCG-style
 * pictures in a black frame (`public/soul/sleeves/<id>.webp`, `npm run soul-sleeves`).
 */
import type { Token } from "../board/palette";
import { overlay } from "../i18n/lang";

export type SleeveCategory = "basic" | "jp2" | "niebo" | "miejsca";

export interface Sleeve {
  id: string;
  name: string;
  category: SleeveCategory;
  /** Price in talents (0 = everyone has it). */
  price: number;
  description: string;
  /** Canvas colours: background gradient (from → via → from), medallion, edge of the deck stack. */
  tones: { from: Token; via: Token; ring: Token; edge: Token };
  /** DOM gradient of a basic sleeve (Tailwind classes) and its medallion. */
  dom: { bg: string; ring: string };
  /** A picture (premium sleeve) instead of the dove medallion. */
  art?: boolean;
}

export const DEFAULT_SLEEVE = "granatowa";

export const SLEEVE_CATEGORIES: { id: SleeveCategory; label: string; note: string }[] = [
  { id: "basic", label: "Podstawowe", note: "Klasyczny rewers z gołębicą w trzech kolorach." },
  {
    id: "jp2",
    label: "Jan Paweł II",
    note: "Zestaw w stylu kolekcjonerskich koszulek: pełny obraz w czarnej ramce, foliowy połysk.",
  },
  { id: "niebo", label: "Niebo", note: "Archanioł, Duch Święty i Gwiazda Morza." },
  {
    id: "miejsca",
    label: "Miejsca i sztuka",
    note: "Oliwa nocą i najrzadsza — opalizujący witraż.",
  },
];

const PREMIUM = {
  tones: { from: "sleeve-frame", via: "navy-800", ring: "gold-300", edge: "gold-300" },
  dom: { bg: "from-sleeve-frame via-navy-800 to-sleeve-frame", ring: "bg-navy/80" },
  art: true,
} as const satisfies Pick<Sleeve, "tones" | "dom" | "art">;

export const SLEEVES: Sleeve[] = [
  {
    id: DEFAULT_SLEEVE,
    name: "Granatowa",
    category: "basic",
    price: 0,
    description: "Klasyczny rewers Walki o duszę.",
    tones: { from: "navy", via: "navy-600", ring: "logo-blue", edge: "logo-yellow" },
    dom: { bg: "from-navy via-navy-600 to-navy", ring: "bg-logo-blue/80" },
  },
  {
    id: "karmazynowa",
    name: "Karmazynowa",
    category: "basic",
    price: 1000,
    description: "Czerwień męczenników i Pięćdziesiątnicy.",
    tones: {
      from: "sleeve-crimson-900",
      via: "sleeve-crimson-600",
      ring: "sleeve-crimson-400",
      edge: "logo-yellow",
    },
    dom: {
      bg: "from-sleeve-crimson-900 via-sleeve-crimson-600 to-sleeve-crimson-900",
      ring: "bg-sleeve-crimson-400/80",
    },
  },
  {
    id: "szmaragdowa",
    name: "Szmaragdowa",
    category: "basic",
    price: 1000,
    description: "Zieleń okresu zwykłego — nadziei i wzrostu.",
    tones: {
      from: "sleeve-emerald-900",
      via: "sleeve-emerald-600",
      ring: "sleeve-emerald-400",
      edge: "logo-yellow",
    },
    dom: {
      bg: "from-sleeve-emerald-900 via-sleeve-emerald-600 to-sleeve-emerald-900",
      ring: "bg-sleeve-emerald-400/80",
    },
  },
  {
    id: "totus-tuus",
    name: "Totus Tuus",
    category: "jp2",
    price: 12000,
    description: "Jan Paweł II błogosławi — z krzyżem papieskim i herbem z literą M.",
    ...PREMIUM,
  },
  {
    id: "wujek-karol",
    name: "Wujek Karol",
    category: "jp2",
    price: 10000,
    description: "Kajakiem po tatrzańskim jeziorze, w tle Giewont z krzyżem.",
    ...PREMIUM,
  },
  {
    id: "nie-lekajcie-sie",
    name: "Nie lękajcie się!",
    category: "jp2",
    price: 10000,
    description: "Uniesiony krzyż papieski i złote promienie nad tłumem.",
    ...PREMIUM,
  },
  {
    id: "michal",
    name: "Św. Michał Archanioł",
    category: "niebo",
    price: 10000,
    description: "Skrzydła, płonący miecz i tarcza „Quis ut Deus?”.",
    ...PREMIUM,
  },
  {
    id: "piecdziesiatnica",
    name: "Pięćdziesiątnica",
    category: "niebo",
    price: 9000,
    description: "Gołębica Ducha Świętego wśród języków ognia.",
    ...PREMIUM,
  },
  {
    id: "stella-maris",
    name: "Stella Maris",
    category: "niebo",
    price: 9000,
    description: "Maryja, Gwiazda Morza, w koronie z dwunastu gwiazd nad Bałtykiem.",
    ...PREMIUM,
  },
  {
    id: "oliwa",
    name: "Oliwa",
    category: "miejsca",
    price: 8000,
    description: "Smukłe wieże katedry oliwskiej pod gwiazdami i złote piszczałki organów.",
    ...PREMIUM,
  },
  {
    id: "witraz",
    name: "Witraż",
    category: "miejsca",
    price: 15000,
    description: "Rozeta z gołębicą — najrzadsza koszulka.",
    ...PREMIUM,
  },
];

const SLEEVES_EN: Record<string, Pick<Sleeve, "name" | "description">> = {
  granatowa: { name: "Navy", description: "The classic Battle for the Soul card back." },
  karmazynowa: { name: "Crimson", description: "The red of the martyrs and of Pentecost." },
  szmaragdowa: { name: "Emerald", description: "The green of Ordinary Time — of hope and growth." },
  "totus-tuus": {
    name: "Totus Tuus",
    description:
      "John Paul II gives his blessing — with the papal cross and the coat of arms with the letter M.",
  },
  "wujek-karol": {
    name: "Uncle Karol",
    description: "Kayaking on a Tatra lake, with Giewont and its cross in the background.",
  },
  "nie-lekajcie-sie": {
    name: "Be Not Afraid!",
    description: "The raised papal cross and golden rays over the crowd.",
  },
  michal: {
    name: "St. Michael the Archangel",
    description: "Wings, a flaming sword and the shield “Quis ut Deus?”.",
  },
  piecdziesiatnica: {
    name: "Pentecost",
    description: "The dove of the Holy Spirit among tongues of fire.",
  },
  "stella-maris": {
    name: "Stella Maris",
    description: "Mary, Star of the Sea, crowned with twelve stars above the Baltic.",
  },
  oliwa: {
    name: "Oliwa",
    description:
      "The slender towers of Oliwa Cathedral under the stars and the golden organ pipes.",
  },
  witraz: { name: "Stained Glass", description: "A rose window with a dove — the rarest sleeve." },
};
for (const s of SLEEVES) if (SLEEVES_EN[s.id]) overlay(s, SLEEVES_EN[s.id]!);

const CATEGORIES_EN: Record<SleeveCategory, { label: string; note: string }> = {
  basic: { label: "Basic", note: "The classic dove back in three colours." },
  jp2: {
    label: "John Paul II",
    note: "A set in the style of collector sleeves: a full picture in a black frame, a foil shine.",
  },
  niebo: { label: "Heaven", note: "The Archangel, the Holy Spirit and the Star of the Sea." },
  miejsca: {
    label: "Places and art",
    note: "Oliwa by night and the rarest one — iridescent stained glass.",
  },
};
for (const c of SLEEVE_CATEGORIES) overlay(c, CATEGORIES_EN[c.id]);

const BY_ID = new Map(SLEEVES.map((s) => [s.id, s]));

/** The sleeve with this id — the default one for unknown ids (old saves, a rival's newer client). */
export const getSleeve = (id?: string | null): Sleeve =>
  (id && BY_ID.get(id)) || BY_ID.get(DEFAULT_SLEEVE)!;

/** A known sleeve id, or the default — for anything that comes over the wire. */
export const cleanSleeve = (id: unknown): string =>
  typeof id === "string" && BY_ID.has(id) ? id : DEFAULT_SLEEVE;

export const sleeveSrc = (s: Sleeve): string | null =>
  s.art ? `${import.meta.env.BASE_URL}soul/sleeves/${s.id}.webp` : null;
