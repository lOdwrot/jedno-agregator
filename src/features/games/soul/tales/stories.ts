import { getLang } from "../i18n/lang";

/** Saints' tales: a short illustrated story (one animated scene per page) and a 3-question quiz. */

export type SceneId =
  | "meadow"
  | "wind"
  | "grotto"
  | "spring"
  | "candles"
  | "pilgrims"
  | "town"
  | "stones"
  | "birds"
  | "wolf"
  | "crib"
  | "sun"
  | "field"
  | "mist"
  | "angels"
  | "snow"
  | "harvest";

export interface TalePage {
  scene: SceneId;
  text: string;
}

export interface QuizQuestion {
  q: string;
  options: string[];
  /** Index of the right option. */
  answer: number;
}

export interface Tale {
  /** Card id of the saint (`data/tales.ts`). */
  id: string;
  title: string;
  pages: TalePage[];
  /** Three questions; the last one always asks who the tale was about. */
  quiz: [QuizQuestion, QuizQuestion, QuizQuestion];
}

const WHO = "O jakim świętym była ta opowieść?";

export const TALES: readonly Tale[] = [
  {
    id: "bernadetta",
    title: "Pastereczka z Lourdes",
    pages: [
      {
        scene: "meadow",
        text: "Dawno temu, u stóp wysokich gór Pirenejów, mieszkała mała Bernadetta. Była drobna, często chorowała i nie umiała jeszcze czytać. Za to bardzo kochała owieczki, które pasła na zielonych łąkach.",
      },
      {
        scene: "wind",
        text: "Pewnego zimowego dnia Bernadetta poszła nad rzekę zbierać chrust. Nagle usłyszała szum, jakby zerwał się silny wiatr… ale gałęzie drzew wcale się nie poruszały!",
      },
      {
        scene: "grotto",
        text: "W skalnej grocie zajaśniało łagodne światło. Stała w nim piękna Pani w białej sukni, z błękitną szarfą i złotymi różami na stopach. Uśmiechnęła się i razem z Bernadettą odmówiła różaniec.",
      },
      {
        scene: "spring",
        text: "Pani przychodziła jeszcze wiele razy. Któregoś dnia powiedziała: „Napij się ze źródła”. Bernadetta zaczęła kopać rękami w błocie… i spod ziemi popłynęła czysta woda. Płynie do dziś!",
      },
      {
        scene: "candles",
        text: "Dorośli nie chcieli wierzyć dziewczynce. Wtedy Pani wyjawiła swoje imię: „Jestem Niepokalane Poczęcie”. Bernadetta nie rozumiała tych trudnych słów, więc powtarzała je przez całą drogę, żeby nie zapomnieć.",
      },
      {
        scene: "pilgrims",
        text: "Dziś do Lourdes przyjeżdżają miliony pielgrzymów z zapalonymi świecami. A Bernadetta? Została siostrą zakonną i mówiła z uśmiechem, że była tylko miotłą, którą Matka Boża posłużyła się, a potem odstawiła do kąta.",
      },
    ],
    quiz: [
      {
        q: "Czym zajmowała się Bernadetta, gdy była małą dziewczynką?",
        options: ["Łowiła ryby w rzece", "Pasła owieczki", "Piekła chleb w piekarni"],
        answer: 1,
      },
      {
        q: "Co popłynęło spod ziemi, gdy Bernadetta kopała w grocie?",
        options: ["Czysta woda ze źródła", "Gorące mleko", "Złote monety"],
        answer: 0,
      },
      {
        q: WHO,
        options: ["Bł. Dorota z Mątów", "Św. Faustyna Kowalska", "Św. Bernadetta Soubirous"],
        answer: 2,
      },
    ],
  },
  {
    id: "biedaczyna",
    title: "Brat wilk i siostra ptaszyna",
    pages: [
      {
        scene: "town",
        text: "W słonecznym mieście Asyż, we Włoszech, żył syn bogatego kupca — Franciszek. Lubił piękne stroje, wesołe zabawy i śpiew. Marzył, że zostanie sławnym rycerzem.",
      },
      {
        scene: "stones",
        text: "Pewnego dnia modlił się w starym, rozpadającym się kościółku. Nagle usłyszał głos z krzyża: „Franciszku, idź i odbuduj mój dom!”. Zostawił bogactwa i zaczął własnymi rękami nosić kamienie.",
      },
      {
        scene: "birds",
        text: "Franciszek kochał wszystko, co stworzył Pan Bóg. Słońce nazywał bratem, a księżyc siostrą. Raz zaczął głosić kazanie ptakom — a one zleciały się całą gromadą i słuchały w ciszy!",
      },
      {
        scene: "wolf",
        text: "W miasteczku Gubbio grasował groźny wilk i wszyscy bali się wychodzić z domów. Franciszek poszedł do niego sam: „Bracie wilku, nie krzywdź już nikogo”. Wilk położył mu łapę na dłoni, a ludzie odtąd go karmili.",
      },
      {
        scene: "crib",
        text: "Na Boże Narodzenie w Greccio Franciszek przygotował w grocie żłóbek z prawdziwym wołem i osiołkiem, żeby każdy zobaczył, jak ubogo urodził się Jezus. Tak zaczęła się tradycja szopek!",
      },
      {
        scene: "sun",
        text: "Wokół Franciszka zebrali się bracia — franciszkanie. Pod koniec życia ułożył „Pieśń słoneczną”, w której dziękował Bogu za słońce, wiatr, wodę i ogień. Pozdrawiał wszystkich słowami: „Pokój i dobro!”.",
      },
    ],
    quiz: [
      {
        q: "Kogo Franciszek nazwał bratem w miasteczku Gubbio?",
        options: ["Niedźwiedzia", "Lisa", "Wilka"],
        answer: 2,
      },
      {
        q: "Co Franciszek przygotował w Greccio na Boże Narodzenie?",
        options: ["Szopkę z wołem i osiołkiem", "Choinkę z lampkami", "Wielki jarmark"],
        answer: 0,
      },
      {
        q: WHO,
        options: ["Św. Jerzy", "Św. Franciszek z Asyżu", "Św. Maksymilian Kolbe"],
        answer: 1,
      },
    ],
  },
  {
    id: "izydor",
    title: "Anioły przy pługu",
    pages: [
      {
        scene: "field",
        text: "Pod Madrytem, w Hiszpanii, żył prosty rolnik Izydor. Nie miał własnej ziemi — orał pole bogatego pana. Ale każdego ranka, zanim zaprzągł woły, biegł jeszcze do kościoła na Mszę świętą.",
      },
      {
        scene: "mist",
        text: "Inni parobkowie zazdrościli mu i skarżyli się: „Izydor się spóźnia, za mało pracuje!”. Pan wstał więc przed świtem i przez gęstą, poranną mgłę poszedł sprawdzić, co się dzieje na polu.",
      },
      {
        scene: "angels",
        text: "I co zobaczył? Izydor się modlił, a obok dwie pary białych wołów same ciągnęły pługi — prowadzone przez aniołów w świetlistych szatach! Bruzdy były proste jak struny.",
      },
      {
        scene: "snow",
        text: "Zimą, gdy śnieg przykrył pola, Izydor niósł do młyna worek ziarna. Zobaczył zmarznięte, głodne ptaki i wysypał im pół worka. Koledzy się śmiali… ale w młynie z worka wyszło więcej mąki niż zwykle!",
      },
      {
        scene: "spring",
        text: "Pewnego upalnego lata pan bardzo chciał pić, a w pobliżu nie było wody. Izydor uderzył ościeniem w suchą ziemię i wytrysnęło chłodne źródło. W Madrycie można je oglądać do dziś.",
      },
      {
        scene: "harvest",
        text: "Izydor i jego żona Maria dzielili się z biednymi każdym kawałkiem chleba. Dziś Izydor jest patronem rolników. Uczy, że modlitwa i praca idą w parze — jak dwa woły w jednym zaprzęgu.",
      },
    ],
    quiz: [
      {
        q: "Kto orał pole, gdy Izydor się modlił?",
        options: ["Sąsiedzi z wioski", "Aniołowie z wołami", "Nikt — pole zostało nieoprane"],
        answer: 1,
      },
      {
        q: "Co Izydor zrobił zimą z częścią ziarna?",
        options: ["Wysypał je głodnym ptakom", "Sprzedał na targu", "Schował w piwnicy"],
        answer: 0,
      },
      {
        q: WHO,
        options: ["Św. Wojciech", "Św. Mikołaj", "Św. Izydor Oracz"],
        answer: 2,
      },
    ],
  },
];

export const taleOf = (id: string): Tale | undefined => {
  const t = TALES.find((x) => x.id === id);
  return t && localTale(t);
};

/** Number of right answers. */
export const score = (t: Tale, picks: readonly number[]) =>
  t.quiz.filter((q, i) => picks[i] === q.answer).length;

const WHO_EN = "Which saint was this tale about?";

/** English texts of the tales: title, page texts and the quiz (same order, same answers). */
const TALES_EN: Record<string, { title: string; pages: string[]; quiz: [string, string[]][] }> = {
  bernadetta: {
    title: "The Shepherdess of Lourdes",
    pages: [
      "Long ago, at the foot of the high Pyrenees, lived little Bernadette. She was small, often ill and couldn't read yet. But she dearly loved the sheep she tended on the green meadows.",
      "One winter day Bernadette went to the river to gather firewood. Suddenly she heard a rushing sound, as if a strong wind had risen… but the branches of the trees didn't move at all!",
      "A gentle light shone in a rocky grotto. In it stood a beautiful Lady in a white dress, with a blue sash and golden roses on her feet. She smiled and prayed the rosary together with Bernadette.",
      "The Lady came many more times. One day she said: “Drink from the spring”. Bernadette began to dig in the mud with her hands… and clear water flowed from under the ground. It still flows today!",
      "The grown-ups didn't want to believe the girl. Then the Lady revealed her name: “I am the Immaculate Conception”. Bernadette didn't understand those difficult words, so she repeated them all the way so as not to forget.",
      "Today millions of pilgrims come to Lourdes with lit candles. And Bernadette? She became a religious sister and said with a smile that she was only a broom that Our Lady used and then put back in the corner.",
    ],
    quiz: [
      [
        "What did Bernadette do when she was a little girl?",
        ["She fished in the river", "She tended sheep", "She baked bread in a bakery"],
      ],
      [
        "What flowed from under the ground when Bernadette dug in the grotto?",
        ["Clear water from a spring", "Hot milk", "Gold coins"],
      ],
      [WHO_EN, ["Bl. Dorothy of Montau", "St. Faustina Kowalska", "St. Bernadette Soubirous"]],
    ],
  },
  biedaczyna: {
    title: "Brother Wolf and Sister Bird",
    pages: [
      "In the sunny town of Assisi, in Italy, lived the son of a rich merchant — Francis. He loved fine clothes, merry games and singing. He dreamed of becoming a famous knight.",
      "One day he was praying in an old, crumbling little church. Suddenly he heard a voice from the cross: “Francis, go and rebuild my house!”. He left his riches and began carrying stones with his own hands.",
      "Francis loved everything the Lord God had made. He called the sun his brother and the moon his sister. Once he began preaching to the birds — and they flocked together and listened in silence!",
      "In the town of Gubbio a fierce wolf was on the prowl and everyone was afraid to leave their homes. Francis went to it alone: “Brother wolf, don't hurt anyone any more”. The wolf put its paw in his hand, and from then on the people fed it.",
      "At Christmas in Greccio Francis prepared a manger in a cave with a real ox and donkey, so that everyone could see how poorly Jesus was born. That's how the tradition of nativity scenes began!",
      "Brothers gathered around Francis — the Franciscans. Near the end of his life he wrote the “Canticle of the Sun”, thanking God for the sun, wind, water and fire. He greeted everyone with the words: “Peace and all good!”.",
    ],
    quiz: [
      ["Whom did Francis call brother in the town of Gubbio?", ["A bear", "A fox", "A wolf"]],
      [
        "What did Francis prepare in Greccio for Christmas?",
        ["A nativity scene with an ox and a donkey", "A Christmas tree with lights", "A big fair"],
      ],
      [WHO_EN, ["St. George", "St. Francis of Assisi", "St. Maximilian Kolbe"]],
    ],
  },
  izydor: {
    title: "Angels at the Plough",
    pages: [
      "Near Madrid, in Spain, lived a simple farmer named Isidore. He had no land of his own — he ploughed a rich man's field. But every morning, before yoking the oxen, he still ran to church for Holy Mass.",
      "The other farmhands were jealous and complained: “Isidore is late, he doesn't work enough!”. So the master got up before dawn and went through the thick morning fog to see what was happening in the field.",
      "And what did he see? Isidore was praying, and beside him two pairs of white oxen were pulling the ploughs by themselves — led by angels in shining robes! The furrows were as straight as strings.",
      "In winter, when snow covered the fields, Isidore was carrying a sack of grain to the mill. He saw frozen, hungry birds and poured out half the sack for them. His friends laughed… but at the mill the sack gave more flour than usual!",
      "One hot summer the master was very thirsty, and there was no water nearby. Isidore struck the dry ground with his goad and a cool spring gushed out. You can still see it in Madrid today.",
      "Isidore and his wife Maria shared every piece of bread with the poor. Today Isidore is the patron of farmers. He teaches that prayer and work go together — like two oxen in one yoke.",
    ],
    quiz: [
      [
        "Who ploughed the field while Isidore prayed?",
        ["Neighbours from the village", "Angels with oxen", "Nobody — the field stayed unploughed"],
      ],
      [
        "What did Isidore do with some of the grain in winter?",
        [
          "He poured it out for hungry birds",
          "He sold it at the market",
          "He hid it in the cellar",
        ],
      ],
      [WHO_EN, ["St. Adalbert", "St. Nicholas", "St. Isidore the Farmer"]],
    ],
  },
};

/** The tale in the current language. */
export function localTale(t: Tale): Tale {
  const en = getLang() === "en" ? TALES_EN[t.id] : undefined;
  if (!en) return t;
  return {
    ...t,
    title: en.title,
    pages: t.pages.map((p, i) => ({ ...p, text: en.pages[i] ?? p.text })),
    quiz: t.quiz.map((q, i) => {
      const e = en.quiz[i];
      return e ? { ...q, q: e[0], options: e[1] } : q;
    }) as Tale["quiz"],
  };
}
