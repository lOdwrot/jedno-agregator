/**
 * Bestiary numbers: the place of a demon card in this list (1-based), shown as "B007/67".
 * NEVER reorder or remove entries — a new demon card is APPENDED at the end
 * (`bestiaryNumbers.test.ts` checks every bestiary card is listed exactly once).
 */
export const BESTIARY_ORDER: readonly string[] = [
  "drzemka", // Chochlik Drzemki
  "odkladanie", // Bies Odkładania
  "scroll", // Diablik Scrollowania
  "zniechecenie", // Zmora Zniechęcenia
  "szyderca", // Szyderczy Chochlik
  "plotka", // Biesik Plotki
  "obmowa", // Demon Obmowy
  "zlosnik", // Złośnik Domowy
  "krytykant", // Czart Krytykant
  "pyszalek", // Pyszałek
  "lewiatan", // Lewiatan Pychy
  "wieczne-jutro", // Wieczne Jutro
  "lawina", // Lawina Oszczerstw
  "smok", // Smok Apokalipsy
  "porownania", // Kusiciel Porównań
  "mamona", // Mamona
  "wybredny", // Wybredny Łakomczuch
  "belzebub", // Belzebub, Pan Much
  "lucyfer", // Lucyfer, Upadły Anioł
  "abaddon", // Abaddon Niszczyciel
  "acedia", // Acedia, Demon Południa
  "algorytm", // Algorytm
  "rozpamietywanie", // Rozpamiętywanie
  "nawyki", // Stare nawyki
  "powiadomienie", // Powiadomienie
  "wymowka", // Wymówka
  "falszywy", // Fałszywy kolega
  "hejt", // Hejt w komentarzach
  "maraton", // Maraton seriali
  "impreza", // Impreza do rana
  "kabaret", // Szyderczy kabaret
  "banka", // Bańka informacyjna
  "galeria", // Galeria w niedzielę
  "reset", // Wielki reset
  "influencer", // Influencer z piekła
  "czat", // Czat grupowy
  "reklama", // Reklama
  "obietnica", // Fałszywa obietnica
  "szef", // Toksyczny szef
  "remont", // Remont u sąsiada
  "ciche-dni", // Ciche dni
  "kompleksy", // Kompleksy
  "marazm", // Duszek Marazmu
  "obojetnosc", // Bies Obojętności
  "letarg", // Letarg, Strażnik Snu
  "letni", // Duch Letniości
  "wygoda", // Bies Wygody
  "belfegor", // Belfegor, Książę Wygody
  "wilk", // Wilk w owczej skórze
  "niezgoda", // Iskra niezgody
  "owczy-ped", // Owczy pęd
  "fala", // Fala z otchłani
  "rog", // Mały róg
  "raz", // Tylko ten jeden raz
  "kajdany", // Kajdany nałogu
  "bestia", // Bestia z morza
  "prorok", // Fałszywy Prorok
  "legion", // Legion
  "babilon", // Babilon Wielki
  "ojciec-klamstwa", // Ojciec kłamstwa
  "duch-swiata", // Duch tego świata
  "jezdziec", // Jeździec na rudym koniu
  "kielich", // Złoty kielich Babilonu
  "znamie", // Znamię Bestii
  "odgrzewany", // Odgrzewany grzech
  "nawrot", // Nawrót starego nałogu
  "antypapiez", // Antypapież
];

const NUMBER = new Map(BESTIARY_ORDER.map((id, i) => [id, i + 1]));

export const BESTIARY_SIZE = BESTIARY_ORDER.length;

/** The card's bestiary number (1-based), or null for cards outside the bestiary. */
export const bestiaryNumber = (cardId: string): number | null => NUMBER.get(cardId) ?? null;

/** "B007" — like the album's "007", with a B so the two never get mixed up. */
export const formatBestiaryNumber = (n: number): string => `B${String(n).padStart(3, "0")}`;
