import { overlay } from "../i18n/lang";

/** Rank ladder of "Walka o duszę": every rank has a patron (picture from `data/art.ts`) and a short story. */
export interface Patron {
  /** Key of the picture in `data/art.ts` / `public/soul/art`. */
  art: string;
  name: string;
  /** Years of life (or a short note). */
  life: string;
  /** Liturgical memorial. */
  feast: string;
  /** Short motto or quote. */
  motto: string;
  bio: string[];
}

export interface Rank {
  name: string;
  emoji: string;
  patron: Patron;
}

export const RANKS: readonly Rank[] = [
  {
    name: "Katechumen",
    emoji: "🕯️",
    patron: {
      art: "wojciech",
      name: "św. Wojciech",
      life: "ok. 956–997",
      feast: "23 kwietnia",
      motto: "Pierwszy, który przyniósł Ewangelię nad Motławę.",
      bio: [
        "Biskup Pragi, który wybrał drogę misjonarza. W 997 roku przybył do Gdańska i ochrzcił wielu jego mieszkańców — to najstarsza wzmianka o naszym mieście.",
        "Ruszył dalej, do Prusów, i tam zginął śmiercią męczeńską. Jest głównym patronem Polski — opiekunem tych, którzy dopiero zaczynają drogę wiary.",
      ],
    },
  },
  {
    name: "Ministrant",
    emoji: "🔔",
    patron: {
      art: "pius10",
      name: "św. Pius X",
      life: "1835–1914",
      feast: "21 sierpnia",
      motto: "Odnowić wszystko w Chrystusie.",
      bio: [
        "Syn listonosza z wioski Riese, został papieżem, ale do końca żył skromnie.",
        "To on pozwolił dzieciom przyjmować Komunię Świętą już od około siódmego roku życia i zachęcał wszystkich do częstej Komunii. Dlatego jest bliskim patronem dzieci pierwszokomunijnych i służby liturgicznej.",
      ],
    },
  },
  {
    name: "Lektor",
    emoji: "📖",
    patron: {
      art: "grzegorz1",
      name: "św. Grzegorz Wielki",
      life: "ok. 540–604",
      feast: "3 września",
      motto: "Sługa sług Bożych.",
      bio: [
        "Papież i doktor Kościoła, znakomity kaznodzieja — jego homilie o Ewangelii czytano przez całe średniowiecze. Od jego imienia pochodzi nazwa chorału gregoriańskiego.",
        "Wysłał misjonarzy do Anglii i jako pierwszy nazwał papieża „sługą sług Bożych”. Pokazuje, że czytanie Słowa to służba, nie popis.",
      ],
    },
  },
  {
    name: "Rycerz Niepokalanej",
    emoji: "🛡️",
    patron: {
      art: "kolbe",
      name: "św. Maksymilian Maria Kolbe",
      life: "1894–1941",
      feast: "14 sierpnia",
      motto: "Tylko miłość jest twórcza.",
      bio: [
        "Franciszkanin, założyciel Niepokalanowa i Rycerstwa Niepokalanej. Wydawał gazety, budował radiostację i marzył, by Dobra Nowina dotarła do każdego.",
        "W obozie Auschwitz dobrowolnie oddał życie za współwięźnia, ojca rodziny Franciszka Gajowniczka. Patron trudnych czasów i ludzi mediów.",
      ],
    },
  },
  {
    name: "Świadek Prawdy",
    emoji: "✊",
    patron: {
      art: "popieluszko",
      name: "bł. ks. Jerzy Popiełuszko",
      life: "1947–1984",
      feast: "19 października",
      motto: "Zło dobrem zwyciężaj.",
      bio: [
        "Kapelan „Solidarności”, który w stanie wojennym odprawiał w Warszawie Msze za Ojczyznę. Mówił o prawdzie, godności i przebaczeniu, nigdy o zemście.",
        "Zamordowany przez funkcjonariuszy Służby Bezpieczeństwa, w 2010 roku ogłoszony błogosławionym. Uczy odwagi bez nienawiści.",
      ],
    },
  },
  {
    name: "Pustelnik",
    emoji: "⛰️",
    patron: {
      art: "celestyn5",
      name: "św. Celestyn V",
      life: "ok. 1210–1296",
      feast: "19 maja",
      motto: "Cisza, w której słychać Boga.",
      bio: [
        "Pustelnik z gór Abruzji, który w 1294 roku niespodziewanie został wybrany papieżem.",
        "Po kilku miesiącach dobrowolnie zrzekł się urzędu, by wrócić do modlitwy i ciszy. Jego pokora przypomina, że najważniejsza walka toczy się w sercu.",
      ],
    },
  },
  {
    name: "Siewca Pokoju",
    emoji: "🕊️",
    patron: {
      art: "jan23",
      name: "św. Jan XXIII",
      life: "1881–1963",
      feast: "11 października",
      motto: "Posłuszeństwo i pokój.",
      bio: [
        "Nazywany „dobrym papieżem” — pogodny, serdeczny, z poczuciem humoru. Zwołał Sobór Watykański II, by otworzyć okna Kościoła na świat.",
        "W encyklice „Pacem in terris” pisał, że pokój buduje się na prawdzie, sprawiedliwości, miłości i wolności.",
      ],
    },
  },
  {
    name: "Hetman",
    emoji: "⚔️",
    patron: {
      art: "innocenty11",
      name: "bł. Innocenty XI",
      life: "1611–1689",
      feast: "12 sierpnia",
      motto: "Wspólnie bronić tego, co cenne.",
      bio: [
        "Papież, który zjednoczył chrześcijańskich władców w Lidze Świętej i wspierał króla Jana III Sobieskiego przed odsieczą wiedeńską w 1683 roku.",
        "Sam żył bardzo skromnie, walczył z nepotyzmem i rozrzutnością na dworze papieskim. Patron tych, którzy prowadzą innych.",
      ],
    },
  },
  {
    name: "Obrońca Bram",
    emoji: "🏰",
    patron: {
      art: "leon1",
      name: "św. Leon Wielki",
      life: "zm. 461",
      feast: "10 listopada",
      motto: "Poznaj, chrześcijaninie, swoją godność.",
      bio: [
        "Papież i doktor Kościoła. W 452 roku wyszedł bez wojska naprzeciw Attyli i przekonał go, by zawrócił spod Rzymu. Kilka lat później wyprosił u Wandalów oszczędzenie mieszkańców miasta.",
        "Jego list o dwóch naturach Chrystusa przyjął Sobór Chalcedoński słowami: „Piotr przemówił przez Leona”.",
      ],
    },
  },
  {
    name: "Pasterz",
    emoji: "🐑",
    patron: {
      art: "jp2",
      name: "św. Jan Paweł II",
      life: "1920–2005",
      feast: "22 października",
      motto: "Nie lękajcie się!",
      bio: [
        "Karol Wojtyła z Wadowic — aktor, robotnik, ksiądz, biskup Krakowa, a od 1978 roku papież. Odwiedził ponad sto krajów i zapoczątkował Światowe Dni Młodzieży.",
        "W 1987 roku na Westerplatte mówił do młodych: „Każdy z was, młodzi przyjaciele, znajduje też w życiu jakieś swoje Westerplatte”.",
      ],
    },
  },
  {
    name: "Opoka",
    emoji: "🗝️",
    patron: {
      art: "piotr",
      name: "św. Piotr Apostoł",
      life: "zm. ok. 64–67",
      feast: "29 czerwca",
      motto: "Ty jesteś Piotr, czyli Skała.",
      bio: [
        "Rybak z Galilei, którego Jezus uczynił rybakiem ludzi. Chodził po wodzie, a potem zaczął tonąć; trzy razy się zaparł, a potem trzy razy wyznał: „Panie, Ty wiesz, że Cię kocham”.",
        "Pierwszy papież, ukrzyżowany w Rzymie. Najwyższa ranga przypomina, że opoka to nie ktoś bez upadków, tylko ktoś, kto zawsze wraca.",
      ],
    },
  },
];

/** English names and patron texts, in the order of `RANKS`. */
const RANKS_EN: { name: string; patron: Omit<Patron, "art"> }[] = [
  {
    name: "Catechumen",
    patron: {
      name: "St. Adalbert",
      life: "c. 956–997",
      feast: "23 April",
      motto: "The first to bring the Gospel to the banks of the Motława.",
      bio: [
        "A bishop of Prague who chose the path of a missionary. In 997 he came to Gdańsk and baptised many of its inhabitants — the oldest mention of our city.",
        "He went on to the Prussians and died a martyr there. He is the principal patron of Poland — the guardian of those just starting out on the way of faith.",
      ],
    },
  },
  {
    name: "Altar Server",
    patron: {
      name: "St. Pius X",
      life: "1835–1914",
      feast: "21 August",
      motto: "To restore all things in Christ.",
      bio: [
        "The son of a village postman from Riese, he became pope but lived modestly to the end.",
        "He let children receive Holy Communion from around the age of seven and encouraged everyone to receive it often. That's why he is a close patron of First Communion children and altar servers.",
      ],
    },
  },
  {
    name: "Lector",
    patron: {
      name: "St. Gregory the Great",
      life: "c. 540–604",
      feast: "3 September",
      motto: "Servant of the servants of God.",
      bio: [
        "Pope and Doctor of the Church, an excellent preacher — his homilies on the Gospel were read throughout the Middle Ages. Gregorian chant takes its name from him.",
        "He sent missionaries to England and was the first to call the pope “the servant of the servants of God”. He shows that reading the Word is service, not showing off.",
      ],
    },
  },
  {
    name: "Knight of the Immaculata",
    patron: {
      name: "St. Maximilian Maria Kolbe",
      life: "1894–1941",
      feast: "14 August",
      motto: "Only love creates.",
      bio: [
        "A Franciscan, founder of Niepokalanów and the Knights of the Immaculata. He published newspapers, built a radio station and dreamed that the Good News would reach everyone.",
        "In the Auschwitz camp he freely gave his life for a fellow prisoner, Franciszek Gajowniczek, a father of a family. Patron of hard times and of media people.",
      ],
    },
  },
  {
    name: "Witness to the Truth",
    patron: {
      name: "Bl. Fr. Jerzy Popiełuszko",
      life: "1947–1984",
      feast: "19 October",
      motto: "Overcome evil with good.",
      bio: [
        "Chaplain of “Solidarity” who celebrated Masses for the Homeland in Warsaw under martial law. He spoke of truth, dignity and forgiveness, never of revenge.",
        "Murdered by officers of the Security Service, declared blessed in 2010. He teaches courage without hatred.",
      ],
    },
  },
  {
    name: "Hermit",
    patron: {
      name: "St. Celestine V",
      life: "c. 1210–1296",
      feast: "19 May",
      motto: "A silence in which God can be heard.",
      bio: [
        "A hermit from the mountains of Abruzzo who was unexpectedly elected pope in 1294.",
        "After a few months he freely gave up the office to return to prayer and silence. His humility reminds us that the most important battle is fought in the heart.",
      ],
    },
  },
  {
    name: "Sower of Peace",
    patron: {
      name: "St. John XXIII",
      life: "1881–1963",
      feast: "11 October",
      motto: "Obedience and peace.",
      bio: [
        "Called “the good pope” — cheerful, warm-hearted, with a sense of humour. He called the Second Vatican Council to open the Church's windows to the world.",
        "In the encyclical “Pacem in terris” he wrote that peace is built on truth, justice, love and freedom.",
      ],
    },
  },
  {
    name: "Hetman",
    patron: {
      name: "Bl. Innocent XI",
      life: "1611–1689",
      feast: "12 August",
      motto: "Together defend what is precious.",
      bio: [
        "The pope who united Christian rulers in the Holy League and supported King Jan III Sobieski before the Relief of Vienna in 1683.",
        "He himself lived very modestly and fought nepotism and extravagance at the papal court. Patron of those who lead others.",
      ],
    },
  },
  {
    name: "Defender of the Gates",
    patron: {
      name: "St. Leo the Great",
      life: "d. 461",
      feast: "10 November",
      motto: "Christian, recognise your dignity.",
      bio: [
        "Pope and Doctor of the Church. In 452 he went out without an army to meet Attila and persuaded him to turn back from Rome. A few years later he won from the Vandals the sparing of the city's people.",
        "The Council of Chalcedon received his letter on the two natures of Christ with the words: “Peter has spoken through Leo”.",
      ],
    },
  },
  {
    name: "Shepherd",
    patron: {
      name: "St. John Paul II",
      life: "1920–2005",
      feast: "22 October",
      motto: "Be not afraid!",
      bio: [
        "Karol Wojtyła from Wadowice — actor, labourer, priest, bishop of Kraków and pope from 1978. He visited over a hundred countries and started World Youth Day.",
        "At Westerplatte in 1987 he told the young: “Each of you, young friends, also finds in life some Westerplatte of your own”.",
      ],
    },
  },
  {
    name: "Rock",
    patron: {
      name: "St. Peter the Apostle",
      life: "d. c. 64–67",
      feast: "29 June",
      motto: "You are Peter, the Rock.",
      bio: [
        "A fisherman from Galilee whom Jesus made a fisher of men. He walked on water and then began to sink; he denied Him three times and then three times confessed: “Lord, You know that I love You”.",
        "The first pope, crucified in Rome. The highest rank reminds us that a rock isn't someone who never falls, but someone who always comes back.",
      ],
    },
  },
];

RANKS.forEach((r, i) => {
  const en = RANKS_EN[i];
  if (!en) return;
  overlay(r, { name: en.name });
  overlay(r.patron, en.patron);
});
