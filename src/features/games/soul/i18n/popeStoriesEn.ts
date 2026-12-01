/** English texts of the pope stories (`popes/stories.ts`): facts in the same order as the Polish ones. */
export interface PopeStoryEn {
  reign: string;
  born: string;
  hook: string;
  facts: readonly (readonly [title: string, text: string])[];
  quote?: readonly [text: string, source: string];
  today: string;
}

export const POPE_STORIES_EN: Record<string, PopeStoryEn> = {
  piotr: {
    reign: "c. 30 – c. 64/67",
    born: "Bethsaida on the Sea of Galilee",
    hook: "An ordinary fisherman who made mistakes — and he was the one Jesus entrusted His Church to.",
    facts: [
      [
        "A fisherman with character",
        "Simon fished with his brother Andrew. When Jesus said “follow Me”, he left his nets at once — no plan B.",
      ],
      [
        "A new name: Rock",
        "Jesus called him Cephas, meaning Rock (Petros in Greek): “You are Peter, and on this rock I will build my Church” (Mt 16:18).",
      ],
      [
        "He walked on water",
        "He was the only disciple who got out of the boat and walked on the water to Jesus. He began to sink when he looked at the waves instead of at Him.",
      ],
      [
        "Fall and return",
        "He denied Jesus three times before the rooster crowed. After the resurrection Jesus asked him three times: “Do you love Me?” — and gave him a second chance.",
      ],
      [
        "A tomb under the dome",
        "He died for his faith in Rome under Emperor Nero. St. Peter's Basilica stands exactly over the place where he was buried.",
      ],
    ],
    quote: ["Lord, to whom shall we go? You have the words of eternal life.", "Jn 6:68"],
    today:
      "You don't have to be perfect for God to count on you. Peter fell, but he always came back — and that was enough to become a rock for others.",
  },
  leon1: {
    reign: "440–461",
    born: "Tuscany (probably)",
    hook: "He went out without an army to face the most fearsome commander of his time — and Rome was saved.",
    facts: [
      [
        "Face to face with Attila",
        "In 452 the Huns were ravaging Italy. Leo rode out to Attila with a few envoys and persuaded him to turn back. The Huns never marched on Rome.",
      ],
      [
        "Negotiating with the Vandals",
        "Three years later the Vandals stood outside Rome. The city couldn't be defended, but Leo secured a promise that it would not be burned and its people would not be killed.",
      ],
      [
        "The letter that ended a dispute",
        "In his “Letter to Flavian” he explained clearly that Jesus is true God and true man. At the Council of Chalcedon the bishops cried out: “Peter has spoken through Leo!”.",
      ],
      [
        "The first “Great”",
        "He was the first pope to be called the Great. He is also a Doctor of the Church — his sermons are still read today.",
      ],
    ],
    quote: ["Christian, recognise your dignity!", "Christmas sermon"],
    today:
      "Courage doesn't always mean muscles. Sometimes it's a calm conversation with someone everyone is afraid of — and faith that God goes with you.",
  },
  grzegorz1: {
    reign: "590–604",
    born: "Rome",
    hook: "A rich man and the mayor of Rome who gave away his fortune, became a monk and called himself “the servant of the servants of God”.",
    facts: [
      [
        "The career he left behind",
        "He was the prefect of Rome — the city's highest official. He gave it up, founded monasteries with the family fortune and became a monk himself.",
      ],
      [
        "A pope in a time of plague",
        "He was elected while the plague was decimating Rome. The first thing he did was lead a great procession of prayer and penance through the city.",
      ],
      [
        "Bread for the hungry",
        "He organised grain handouts for the poor and every day welcomed poor people at his table. He called himself “the servant of the servants of God” — popes still use the title today.",
      ],
      [
        "A mission to the end of the world",
        "He sent monks with Augustine to England to preach the Gospel to the Anglo-Saxons. That's how the Church in Canterbury began.",
      ],
      [
        "Gregorian chant",
        "The chant the Church has prayed with for centuries is named after him. Tradition says he put the liturgical melodies in order.",
      ],
    ],
    quote: ["The proof of love is in the deeds.", "homilies on the Gospels"],
    today:
      "True greatness is service. Instead of asking “what's in it for me?”, ask today: “who can I help?”.",
  },
  celestyn5: {
    reign: "1294 (5 months)",
    born: "Molise, Italy",
    hook: "A mountain hermit pulled from his cave onto the papal throne — who had the courage to say: “this isn't for me”.",
    facts: [
      [
        "The hermit of Morrone",
        "Peter of Morrone lived alone for years in the mountains of Abruzzo, praying and fasting. A community grew up around him — the Celestines.",
      ],
      [
        "A conclave that lasted 2 years",
        "The cardinals couldn't agree for over two years. When the hermit wrote them a letter of warning, they elected… him. He was about 85.",
      ],
      [
        "Bull of Forgiveness",
        "In L'Aquila he proclaimed an indulgence for everyone who sincerely converts. That feast — the Perdonanza — is still celebrated there every year at the end of August.",
      ],
      [
        "A brave resignation",
        "After five months he decided he couldn't govern and gave up the office. In 2009 Benedict XVI laid his own pallium on his tomb — and 4 years later resigned himself.",
      ],
    ],
    today: "Humility isn't weakness. Knowing your limits and saying so honestly takes courage too.",
  },
  pius5: {
    reign: "1566–1572",
    born: "Bosco near Alessandria, Italy",
    hook: "A shepherd boy who became pope — and asked the whole of Europe to pray the rosary.",
    facts: [
      [
        "Sheep first",
        "Antonio Ghislieri came from a poor family and tended sheep as a boy. At 14 he joined the Dominicans.",
      ],
      [
        "Why the white cassock?",
        "As pope he didn't give up his white Dominican habit. According to tradition, that's why popes dress in white.",
      ],
      [
        "Order after the Council",
        "He put the decisions of the Council of Trent into practice: he issued the Roman Catechism, a new breviary and the Missal the Church used for 400 years.",
      ],
      [
        "Lepanto",
        "In 1571 at Lepanto the Christian fleet faced a mighty Turkish fleet. Pius V asked everyone to pray the rosary — the battle ended in victory.",
      ],
      [
        "Feast of the Rosary",
        "To remember the victory he established the feast of Our Lady of Victory — today we celebrate it on 7 October as Our Lady of the Rosary.",
      ],
    ],
    today:
      "Pius V knew prayer isn't an extra but the strongest weapon. You have a rosary or an app in your pocket — reach for it before you start to worry.",
  },
  innocenty11: {
    reign: "1676–1689",
    born: "Como, Lombardy",
    hook: "The pope who united Europe to help Vienna — and King Jan III Sobieski sent him a captured banner.",
    facts: [
      [
        "The Holy League",
        "When a huge Turkish army besieged Vienna in 1683, Innocent XI persuaded rulers to form an alliance and sent money for the troops — the Polish ones too.",
      ],
      [
        "The Relief of Vienna",
        "On 12 September 1683 the hussars of Jan III Sobieski routed the Turks. The king wrote to the pope: “We came, we saw, God conquered”.",
      ],
      [
        "Feast of the Name of Mary",
        "To remember the victory the pope established for the whole Church the feast of the Most Holy Name of Mary — 12 September.",
      ],
      [
        "Thrifty and honest",
        "He stopped handing out offices to relatives, cut spending and paid off the debts of the Papal States. He himself lived very modestly.",
      ],
    ],
    quote: [
      "Venimus, vidimus, Deus vicit — we came, we saw, God conquered.",
      "Jan III Sobieski to the pope, 1683",
    ],
    today:
      "Great things happen when people can act together. You too can unite instead of divide — in your class, your team, your parish.",
  },
  pius9: {
    reign: "1846–1878",
    born: "Senigallia, Italy",
    hook: "A record holder: he led the Church for 31 years — longer than anyone after St. Peter.",
    facts: [
      [
        "The longest pontificate",
        "31 years and over 7 months — no other pope (except St. Peter, according to tradition) served longer.",
      ],
      [
        "The Immaculate Conception",
        "In 1854 he proclaimed the dogma that Mary was free from sin from the very beginning. Four years later in Lourdes Mary introduced herself to Bernadette: “I am the Immaculate Conception”.",
      ],
      [
        "The First Vatican Council",
        "He called the first council in 300 years. It was interrupted by war — Italian troops took Rome in 1870.",
      ],
      [
        "Prisoner of the Vatican",
        "After Rome was lost he never left the Vatican again, as a protest. Yet he showed that a pope's strength doesn't depend on land and armies.",
      ],
      [
        "He overcame illness",
        "As a boy he had epilepsy and feared he would never become a priest. He prayed for health — and recovered.",
      ],
    ],
    today:
      "When you lose something, you don't lose yourself. Who you are in God's eyes remains even when everything around you falls apart.",
  },
  leon13: {
    reign: "1878–1903",
    born: "Carpineto Romano, Italy",
    hook: "The pope who stood up for workers, loved the rosary and was the first to be filmed by a camera.",
    facts: [
      [
        "Rerum novarum",
        "In 1891 he wrote an encyclical on the condition of workers: a fair wage, rest on Sundays and the right to form associations. It was the beginning of the Church's social teaching.",
      ],
      [
        "Pope of the rosary",
        "He wrote no fewer than eleven encyclicals on the rosary. Thanks to him October became the month of the rosary.",
      ],
      [
        "First on film",
        "In 1896 he became the first pope to be filmed — he blessed the camera. A recording of his voice has survived too.",
      ],
      [
        "Prayer to St. Michael",
        "He composed the prayer to St. Michael the Archangel that many people still say after Mass today.",
      ],
      [
        "93 years",
        "When elected he was 67 and in poor health — people thought his pontificate would be short. He reigned for 25 years and died at 93.",
      ],
    ],
    quote: [
      "Saint Michael the Archangel, defend us in battle.",
      "Prayer to St. Michael the Archangel",
    ],
    today:
      "Leo XIII showed that faith also concerns work, wages and justice. When you see someone treated unfairly, don't walk past.",
  },
  pius10: {
    reign: "1903–1914",
    born: "Riese, Veneto",
    hook: "A boy from a poor village family who opened the way to Holy Communion for children.",
    facts: [
      [
        "Barefoot to school",
        "Giuseppe Sarto was the son of the village postman. To save his shoes, he carried them in his hand and put them on only just before school.",
      ],
      [
        "Communion for children",
        "Before, people often received First Communion only as teenagers. Pius X let children receive Jesus as soon as they could tell ordinary bread from the Eucharist — around the age of 7.",
      ],
      [
        "Frequent Communion",
        "He encouraged people to receive Communion often, even daily — not as a reward for the perfect, but as medicine for the weak.",
      ],
      [
        "The return of chant",
        "He wanted Gregorian chant to sound in churches again instead of operatic arias.",
      ],
      [
        "A saint pope after centuries",
        "He was canonised in 1954 — the first pope declared a saint since Pius V (16th century).",
      ],
    ],
    quote: ["To restore all things in Christ.", "papal motto (Instaurare omnia in Christo)"],
    today:
      "Jesus wants to be close to you right now, not only “when you grow up” or “when you're better”.",
  },
  jan23: {
    reign: "1958–1963",
    born: "Sotto il Monte, Lombardy",
    hook: "“The Good Pope” from a big peasant family — meant to be pope “for a short while”, he opened the windows of the whole Church.",
    facts: [
      [
        "One of thirteen",
        "Angelo Roncalli was the fourth of thirteen children in a poor farming family. All his life he remembered what a modest dinner tastes like.",
      ],
      [
        "A medic in the war",
        "During the First World War he served as a medical orderly and army chaplain. He saw suffering up close — and that's why he longed so much for peace.",
      ],
      [
        "He saved people",
        "As a papal diplomat in Turkey during the Second World War he helped Jews fleeing the Nazis — among other things by getting them documents.",
      ],
      [
        "The Second Vatican Council",
        "Everyone thought he'd be pope “for a short while”. But he called a council that renewed the Church — he said he wanted to “open the windows”.",
      ],
      [
        "A sense of humour",
        "Asked how many people work in the Vatican, he replied: “About half of them”.",
      ],
    ],
    quote: [
      "When you go home, you will find your children. Give them a hug and say: this is a hug from the pope.",
      "“Moonlight speech”, 11 Oct 1962",
    ],
    today:
      "Kindness and a smile change the world more than you think. You don't have to wait for a big occasion — start at home.",
  },
  jp2: {
    reign: "1978–2005",
    born: "Wadowice",
    hook: "Actor, poet, labourer, skier — and a pope who also visited Gdańsk, Sopot and Pelplin.",
    facts: [
      [
        "Actor and poet",
        "Karol Wojtyła acted in the theatre and wrote poems and plays. During the war he did manual work in a quarry and at the Solvay factory.",
      ],
      [
        "Mountains and kayaks",
        "He loved skiing, hiking and kayaking trips with young people — they called him “Uncle”. Even as pope he sometimes slipped away to the mountains.",
      ],
      [
        "104 journeys",
        "On 104 foreign pilgrimages he visited about 130 countries. He started World Youth Day, which brings together millions of young people from all over the world.",
      ],
      [
        "Westerplatte and the coast",
        "At Westerplatte in 1987 he told young people that everyone has “their own Westerplatte” — values that must be defended. In 1999 he celebrated Mass in Sopot and visited Pelplin.",
      ],
      [
        "He forgave his assassin",
        "On 13 May 1981 he was seriously wounded by gunfire in St. Peter's Square. After leaving hospital he visited his attacker in prison and forgave him.",
      ],
    ],
    quote: [
      "You must demand of yourselves, even if others do not demand of you.",
      "to young people at Jasna Góra, 1983",
    ],
    today:
      "Your Westerplatte is something you won't give up — truth, a pure heart, friendship with God. Don't be afraid to defend it!",
  },
  benedykt16: {
    reign: "2005–2013",
    born: "Marktl, Bavaria",
    hook: "A professor who played Mozart on the piano and showed that faith and reason are friends.",
    facts: [
      [
        "Pianist",
        "Joseph Ratzinger played the piano from childhood. His favourite composer was Mozart — even as pope he found time for music.",
      ],
      [
        "A brilliant theologian",
        "He was a professor, an expert at the Second Vatican Council and for almost 25 years John Paul II's closest collaborator.",
      ],
      [
        "God is love",
        "He called his first encyclical “Deus caritas est” — “God is love”. He also wrote three books about Jesus of Nazareth.",
      ],
      [
        "A friend of cats",
        "He was famous for his love of cats — they say the ones in his Rome neighbourhood came to him like an old acquaintance.",
      ],
      [
        "A humble decision",
        "In 2013 he became the first pope in almost 600 years to resign, because he felt his strength failing. He spent the rest of his life in prayer.",
      ],
    ],
    quote: ["Whoever believes is never alone.", "homily at the start of the pontificate, 2005"],
    today:
      "Ask, think, read — faith isn't afraid of hard questions. And when you feel lonely, remember: with God you are never alone.",
  },
  franciszek: {
    reign: "2013–2025",
    born: "Buenos Aires, Argentina",
    hook: "The first pope from the Americas, who rode the metro, cooked for himself and asked the young to “make a mess!”.",
    facts: [
      [
        "Chemical technician",
        "Before joining the Jesuits, Jorge Bergoglio graduated from a technical school in chemistry and worked in a lab. He also earned extra money as a club bouncer — he later laughed about it.",
      ],
      [
        "San Lorenzo fan",
        "All his life he supported the football team San Lorenzo of Buenos Aires. He also loved tango and literature.",
      ],
      [
        "The metro bishop",
        "As Archbishop of Buenos Aires he lived in a small flat, cooked for himself and travelled to poor neighbourhoods by metro and bus.",
      ],
      [
        "Nothing but “firsts”",
        "The first pope from the Americas, the first Jesuit and the first to choose the name Francis — in honour of the saint of the poor.",
      ],
      [
        "Get off the couch!",
        "At World Youth Day in Kraków in 2016 he argued that happiness isn't found on the couch — and urged young people to get up and leave a mark.",
      ],
    ],
    quote: [
      "We didn't come into this world to vegetate, but to leave a mark.",
      "World Youth Day in Kraków, 2016",
    ],
    today:
      "The Couch Imps want you to just keep scrolling. Francis says: get up, go to people and do something good — your life is meant to leave a mark.",
  },
  leon14: {
    reign: "since 2025",
    born: "Chicago, United States",
    hook: "A mathematician from Chicago and a missionary in Peru who greeted the world with the words: “Peace be with you all!”.",
    facts: [
      [
        "Mathematician",
        "Robert Francis Prevost first studied mathematics and then joined the Order of Saint Augustine.",
      ],
      [
        "Missionary in Peru",
        "For many years he worked as a missionary in Peru and later was bishop of Chiclayo. He holds Peruvian citizenship too.",
      ],
      [
        "Nothing but “firsts”",
        "Elected on 8 May 2025 as the first pope from the United States and the first Augustinian on the Chair of Peter.",
      ],
      [
        "Why Leo?",
        "He chose the name in memory of Leo XIII — who defended workers in the age of steam engines — because the new pope wants to help people in the age of artificial intelligence.",
      ],
      [
        "In the One — one",
        "His motto is St. Augustine's “In Illo uno unum”: though we are many, in Christ we are one.",
      ],
    ],
    quote: ["Peace be with you all!", "first words from the loggia, 8 May 2025"],
    today:
      "A pope is called pontifex — a bridge builder. You can build bridges too: make up with someone, invite the person standing on the sidelines into your group.",
  },
};
