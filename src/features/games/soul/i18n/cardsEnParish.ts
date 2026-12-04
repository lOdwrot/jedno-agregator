import type { CardEn } from "./cards";

/** English wording of the parish cards (incl. the saints' tales and the orders). */
export const CARDS_EN_PARISH: Record<string, CardEn> = {
  ministrant: {
    n: "Altar Server",
    f: "Always at the 7 a.m. meeting. Almost always. Well, once.",
    a: [["Consecration Bell"], ["Passing the Cruets"]],
  },
  lektor: {
    n: "Lector",
    f: "Rehearsed “The Book of Nehemiah” 14 times. He got “Melchizedek”.",
    a: [["The Word of the Lord", "Draw 1 card."], ["Responsorial Psalm"]],
    ab: ["Lectionary", "Once per turn: draw 1 card."],
  },
  ceremoniarz: {
    n: "Master of Ceremonies",
    f: "Knows who stands where, when to kneel and why the candle is crooked. It is crooked.",
    a: [["Entrance Procession"]],
    ab: ["By the Rubrics", "Your attacks deal +10 damage."],
  },
  kleryk: {
    n: "Seminarian on Placement",
    f: "Says “Dominus vobiscum” even to the cat.",
    a: [["Latin Exam", "Flip a coin. Heads: +10."]],
  },
  wikariusz: {
    n: "Curate",
    f: "Teaches religion in three schools and leads the youth choir. Sleeps on Wednesdays.",
    a: [
      ["Youth Sermon", "Flip a coin. Heads: the defender is stopped."],
      ["Block Carol Visit", "10 damage to each of the rival's benched characters."],
    ],
  },
  proboszcz: {
    n: "Parish Priest",
    f: "Knows every parishioner by name and every roof tile by number.",
    a: [
      ["Parish Notices", "Draw 2 cards."],
      ["Roof Repairs", "The Parish Priest takes 20 damage (from sheer excitement)."],
    ],
    ab: [
      "Good Shepherd",
      "Works from the bench too: your other Seminarians on Placement, Curates and Parish Priests deal +30 damage (does not stack).",
    ],
  },
  scholanka: {
    n: "Youth Choir Singer",
    f: "Guitar tuned, capo on the second fret, lyrics on the phone.",
    a: [["Who Sings Prays Twice", "Heal 10 from this character."], ["High C"]],
  },
  babcia: {
    n: "Granny with a Rosary",
    f: "She prays for you. Yes, for you too. Since 1987.",
    a: [["A Decade for the Grandson", "Flip a coin. Heads: +30."]],
    ab: ["Tough as Granny", "This character takes 10 less damage."],
  },
  oazowicz: {
    n: "Oasis Youth",
    f: "Has 14 retreat name badges and only one clean T-shirt.",
    a: [["Cheerful Evening"]],
  },
  animator: {
    n: "Youth Leader",
    f: "Runs the group, the kitchen and the playlist. At the same time.",
    a: [
      ["Summer Retreat", "Attach 1 Grace from your deck to a benched character."],
      ["Tent of Meeting"],
    ],
    ab: [
      "Campfire",
      "Once per turn: attach 1 Grace from your deck to your character that needs it most.",
    ],
  },
  dyrygentka: {
    n: "Choir Director",
    f: "One look silences the altos, the sopranos and the altar server with the bell.",
    a: [["Thursday Rehearsal", "Heal 10 from each of your characters."], ["On “One, Two, Three”"]],
  },
  chor: {
    n: "Cathedral Choir",
    f: "Who sings prays twice. A cathedral choir — forty times at once.",
    a: [["Gloria in excelsis", "Heal 20 from each of your characters."]],
    ab: ["Four Voices", "At the end of your turn heal 20 from this character."],
  },
  moderator: {
    n: "Oasis Moderator",
    f: "Fifteen days of retreat, three guitars and one broken-down bus. Everyone came back changed.",
    a: [
      [
        "Tent of Meeting",
        "Attach 1 Grace from your deck to the benched character that has the fewest.",
      ],
      ["Oasis of New Life", "Remove statuses from all your characters."],
    ],
    ab: [
      "Community",
      "Works from the bench too: all your characters' attacks cost 1 Grace less (several Moderators do not stack).",
    ],
  },
  siostra: {
    n: "Religious Sister",
    f: "Sees everything. Especially chewing gum in church.",
    a: [["Adoration", "Heal 10 from each of your characters."]],
    ab: [
      "Bandage",
      "Once per turn: heal 10 from your most injured character, then flip a coin. Heads: heal 10 more.",
    ],
  },
  organista: {
    n: "The Organist",
    f: "Has played for 40 years. Keeps the sheet music just for show.",
    a: [["Lullaby on the Pipes", "The defender falls asleep."], ["Toccata on Full Organ"]],
  },
  kancelaria: {
    n: "Parish Office Lady",
    f: "Open Tuesdays and Thursdays, 4:00–5:30 p.m. But for you she'll make an exception.",
    a: [["Stamped Certificate"]],
    ab: ["Parish Registers", "Once per turn: draw cards until you have 4 in your hand."],
  },
  wojciech: {
    n: "St. Adalbert",
    s: "bishop and missionary, 10th c.",
    f: "In 997 he baptised crowds in the town of Gyddanyzc — the first mention of Gdańsk!",
    a: [
      ["Baptism in Gyddanyzc", "10 damage to each of the rival's benched characters."],
      ["Mission to the Prussians"],
    ],
  },
  dorota: {
    n: "Bl. Dorothy of Montau",
    s: "patroness of Pomerania, 14th c.",
    f: "Mystic, wife and mother from Gdańsk. She spent her last years in a cell by the cathedral in Kwidzyn.",
    a: [["Anchoress's Prayer", "Heal 20 from this character."]],
    ab: ["Cell by the Cathedral", "This character is immune to sleep, being stopped and doubt."],
  },
  komorowski: {
    n: "Bl. Fr. Bronisław Komorowski",
    s: "martyr of Gdańsk, 20th c.",
    f: "He built the Church of Christ the King in Gdańsk. Murdered in Stutthof in 1940.",
    a: [["A Polish Parish in the Free City"]],
    ab: ["Faithful to the End", "This character takes 10 less damage."],
  },
  popieluszko: {
    n: "Bl. Fr. Jerzy Popiełuszko",
    s: "chaplain of “Solidarity”, 20th c.",
    f: "He celebrated Masses for the Homeland. He taught that truth is not defeated by hatred.",
    a: [["Overcome Evil with Good", "+10 for every 10 damage on this character."]],
    ab: [
      "Solidarity",
      "+20 endurance for every other blessed character in play on your side of the table.",
    ],
  },
  kandydat: {
    n: "Papal Candidate",
    s: "cardinal — a future pope?",
    f: "Entered the conclave as a cardinal. They say whoever enters as pope leaves as a cardinal.",
    a: [["Veni Creator", "Draw 1 card."], ["Vote in the Sistine Chapel"]],
  },
  piotr: {
    n: "St. Peter",
    s: "the first pope, 1st c.",
    f: "A fisherman from Galilee. Denied three times, confessed his love three times. A rock with character.",
    a: [["Put Out into the Deep", "Draw 2 cards."], ["Keys of the Kingdom"]],
    ab: ["The Rock", "This character takes 20 less damage."],
  },
  leon1: {
    n: "St. Leo I the Great",
    s: "pope, 5th c.",
    f: "In 452 he went out to meet the Huns. The Huns turned back. Nobody knows what he said to this day.",
    a: [["Stopping Attila", "Flip a coin. Heads: the defender is stopped."], ["Letter to Flavian"]],
  },
  grzegorz1: {
    n: "St. Gregory I the Great",
    s: "pope, 6th c.",
    f: "He made the title “servant of the servants of God” famous. The chant was named after him.",
    a: [["Gregorian Chant", "Heal 20 from each of your characters."]],
    ab: ["Servant of the Servants of God", "Retreating your characters costs nothing."],
  },
  celestyn5: {
    n: "St. Celestine V",
    s: "pope, 13th c.",
    f: "A hermit elected pope. After five months he gave back the tiara and returned to his cell — no luggage.",
    a: [["Silence of the Hermitage", "Heal 30 from this character."], ["Bull of Forgiveness"]],
    ab: ["Hermit of Morrone", "While this character is active, no player can play items."],
  },
  pius5: {
    n: "St. Pius V",
    s: "pope, 16th c.",
    f: "A Dominican who never took off his white habit — that's why popes wear white. Before Lepanto he asked for the rosary.",
    a: [
      ["Roman Catechism", "Draw 1 card."],
      ["Rosary at Lepanto", "Flip a coin. Heads: +30."],
    ],
    ab: ["White Habit", "This character is immune to sleep, being stopped and doubt."],
  },
  innocenty11: {
    n: "Bl. Innocent XI",
    s: "pope, 17th c.",
    f: "He united the rulers against the siege of Vienna. Sobieski wrote back: “Venimus, vidimus, Deus vicit”.",
    a: [
      ["Holy League", "20 damage to each of the rival's benched characters."],
      ["Relief of Vienna"],
    ],
  },
  pius9: {
    n: "Bl. Pius IX",
    s: "pope, 19th c.",
    f: "The longest pontificate after St. Peter. After Rome was lost he never left the walls — and visitors stopped coming.",
    a: [
      ["Immaculate Conception", "Remove all statuses from your characters."],
      ["First Vatican Council"],
    ],
    ab: [
      "Prisoner of the Vatican",
      "While this character is active, no player can play supporters.",
    ],
  },
  leon13: {
    n: "Leo XIII",
    s: "pope, 19th c.",
    f: "He stood up for a fair wage for workers. In 1896 he became the first pope to bless… a film camera.",
    a: [
      ["Prayer to St. Michael", "Discard 1 Temptation from the defender."],
      ["Rerum novarum", "Heal 20 from each of your characters."],
    ],
    ab: ["Pope of the Rosary", "This character takes 10 less damage."],
  },
  pius10: {
    n: "St. Pius X",
    s: "pope, 20th c.",
    f: "He let children receive Holy Communion. First Communion photos — that's thanks to him.",
    a: [["Catechism"]],
    ab: ["Frequent Communion", "Once per turn you may draw 1 card."],
  },
  jan23: {
    n: "St. John XXIII",
    s: "pope, 20th c.",
    f: "He called the Council. In the evening he told people to go home and hug their children — “that's the pope's caress”.",
    a: [["Open the Windows", "Draw 1 card."]],
    ab: ["The Good Pope", "At the end of your turn heal 20 from this character."],
  },
  jp2: {
    n: "St. John Paul II",
    s: "pope, 20th/21st c.",
    f: "At Westerplatte in 1987 he told young people that everyone has their own Westerplatte in life.",
    a: [["Be Not Afraid!", "Remove all statuses from your characters."], ["Your Own Westerplatte"]],
  },
  benedykt16: {
    n: "Benedict XVI",
    s: "pope, 21st c.",
    f: "“A humble worker in the vineyard of the Lord”. He wrote more books than many of us have read.",
    a: [
      ["Faith and Reason", "Discard 1 Temptation from the defender."],
      ["Deus caritas est", "Heal 30 from this character."],
    ],
  },
  franciszek: {
    n: "Francis",
    s: "pope, 21st c.",
    f: "At World Youth Day in Rio he urged the young: “make a mess!”. We take it literally.",
    a: [
      ["Field Hospital", "Heal 30 from each of your characters."],
      ["Hagan lío!", "10 damage to each of the rival's benched characters."],
    ],
    ab: [
      "Second Conclave",
      "Once per turn, if this character is active: put a Papal Candidate from your discard pile into your hand.",
    ],
  },
  leon14: {
    n: "Leo XIV",
    s: "pope, 21st c.",
    f: "An Augustinian from Chicago, a missionary in Peru. His first words from the loggia: “Peace be with you all!”.",
    a: [
      ["Peace Be with You All!", "Remove all statuses from your characters."],
      ["Bridge Builder"],
    ],
    ab: [
      "In Illo uno unum",
      "Works from the bench too: all your characters' attacks cost 1 Grace less (does not stack with other such abilities).",
    ],
  },
  wolontariuszka: {
    n: "Caritas Volunteer",
    f: "A Christmas parcel, a supermarket collection, a shift at the soup kitchen. And she'll still make it to the Advent dawn Mass.",
    a: [["All I Have", "You may discard up to 3 Graces from your hand: +20 damage for each."]],
  },
  kaznodzieja: {
    n: "Retreat Preacher",
    f: "Speaks for forty minutes and nobody looks at the clock. Miracle of miracles.",
    a: [["Fiery Sermon", "You may discard up to 2 Graces from your hand: +30 damage for each."]],
  },
  ewangelizator: {
    n: "Street Evangelist",
    f: "Passers-by give him a wide berth. Some come back a week later with a question.",
    a: [
      ["Invitation Leaflet"],
      ["Megaphone on the Promenade", "Discard 2 Graces from this character."],
    ],
  },
  pielgrzym: {
    n: "Pilgrim to Jasna Góra",
    f: "Nine days of walking, forty blisters and one view of the monastery tower. Worth it.",
    a: [
      ["Singing at the Rest Stop", "Heal 20 from this character."],
      ["The Last 30 Kilometres", "Discard all Graces from this character."],
    ],
  },
  jerzy: {
    n: "St. George",
    s: "knight and martyr, 4th c.",
    f: "A dragon, a princess, a horse and a spear. The dragon still doesn't know what hit it.",
    a: [
      ["Shield of Faith", "Flip a coin. Heads: the rival's active character is stopped."],
      ["Dragon Spear", "Flip a coin. Heads: +40 damage."],
    ],
  },
  kolbe: {
    n: "St. Maximilian Kolbe",
    s: "Franciscan, martyr of Auschwitz, 20th c.",
    f: "He published a newspaper with a million copies. Yet he gave his strongest sermon without words.",
    a: [
      [
        "Knights of the Immaculata",
        "You may discard up to 2 Graces from your hand: +30 damage for each.",
      ],
      ["I Give My Life for a Brother", "Discard all Graces from this character."],
    ],
  },
  sobor: {
    n: "Express Vatican Council",
    f: "The Council fathers met from 1962 to 1965. This version fits in one turn.",
    t: "Play if you have a Grace and a pope in your hand: discard 1 Grace and put that pope on your bench straight from your hand — no candidate needed.",
  },
  woda: {
    n: "Holy Water",
    f: "The font by the door. Works better with faith than out of habit.",
    t: "Heal 30 from one of your characters.",
  },
  rozaniec: {
    n: "Rosary",
    f: "One in every jacket pocket. And in the glove box.",
    t: "Look at the top card of your deck. Put it into your hand, or discard it and draw a card.",
  },
  medalik: {
    n: "Godmother's Medal",
    f: "Not an amulet! A sign of Whom you belong to.",
    t: "During the rival's next turn your active character takes 20 less damage.",
  },
  pismo: {
    n: "Holy Scripture",
    f: "A bestseller for two thousand years. Reviews: very good.",
    t: "Put a random character from your deck into your hand.",
  },
  ogloszenia: {
    n: "Parish Announcements",
    f: "Heard from the pulpit all the way to the last pew. Even the one under the choir loft.",
    t: "Discard 2 cards from your hand. Choose any character from your deck and put it into your hand.",
  },
  ksiega: {
    n: "Parish Register",
    f: "Baptisms, weddings and confirmations are written here. No one is forgotten.",
    t: "Put a character from your discard pile into your hand (the most useful one right now).",
  },
  kadzidlo: {
    n: "Incense",
    f: "Altar servers know: first the charcoal, then the coughing.",
    t: "Remove statuses from your active character and heal 20 from it.",
  },
  gromnica: {
    n: "Candlemas Candle",
    f: "Our Lady of the Thunder Candle chases away wolves. And temptations.",
    t: "Flip a coin. Heads: discard 1 Temptation from the rival's active fiend. Tails: heal 20 from your most injured character.",
  },
  koscielny: {
    n: "The Sacristan",
    f: "Has keys to everything. Even to the sacristy nobody has ever seen.",
    t: "Switch your active character with a chosen benched character.",
  },
  katechetka: {
    n: "The Catechist",
    f: "“Notebooks on the desk, today's quiz is on the sacraments”.",
    t: "Shuffle your hand into your deck and draw 5 cards.",
  },
  kolo: {
    n: "Living Rosary Circle",
    f: "Twenty people, twenty mysteries, one community.",
    t: "Heal 20 from each of your characters.",
  },
  rekolekcje: {
    n: "Retreat Invitation",
    f: "Some come “just for a moment”. They stay for three days.",
    t: "Switch the rival's active fiend with a chosen fiend from their bench.",
  },
  spowiedz: {
    n: "Confession",
    f: "A clean slate. Literally — only in this game.",
    t: "Fully heal your active character and remove its statuses.",
  },
  pielgrzymka: {
    n: "Pilgrimage to Jasna Góra",
    f: "Blisters on the feet, joy in the heart, a dozen or so days of walking.",
    t: "Attach 2 Graces from your deck to one of your characters.",
  },
  zbiorka: {
    n: "Altar Servers' Meeting",
    f: "Whoever came gets the bells. Whoever was late — the incense.",
    t: "Draw 3 cards.",
  },
  rada: {
    n: "Parish Council",
    f: "Three hours about the colour of the new pews. But a decision was made!",
    t: "Draw cards until you have 6 in your hand.",
  },
  profesor: {
    n: "The Professor Priest",
    f: "His patrology lecture begins: “Forget everything you were taught”.",
    t: "Discard your whole hand and draw 7 cards.",
  },
  rzecznik: {
    n: "The Spokesman Priest",
    f: "“I have nothing to add on this matter”. And he adds another 20 minutes.",
    t: "Each player puts their hand on the bottom of their deck and draws as many cards as they still have souls to win.",
  },
  zapisy: {
    n: "Oasis Sign-up",
    f: "The list hangs in the sacristy. The pen is tied on a string.",
    t: "Put a random basic character from your deck onto your bench.",
  },
  paschal: {
    n: "Paschal Candle",
    f: "It burns from the Easter Vigil through the whole Easter season.",
    t: "Put 2 Graces from your deck into your hand.",
  },
  marnotrawny: {
    n: "Return of the Prodigal Son",
    f: "“He was lost, and is found” (Lk 15:32). His father watched for him every day.",
    t: "Shuffle up to 5 cards from your discard pile into your deck (characters first, then Graces).",
  },
  oliwa: {
    n: "Oliwa Archcathedral",
    f: "An organ with moving angels. The fiends don't enjoy this concert.",
    t: "Your characters' attacks deal +10 damage.",
  },
  mariacka: {
    n: "St. Mary's Basilica",
    f: "One of the largest brick churches in the world. Room for everyone.",
    t: "At the end of your turn heal 10 from each of your characters.",
  },
  kalwaria: {
    n: "Wejherowo Calvary",
    f: "Dozens of chapels on the hills. The Way of the Cross, out of breath.",
    t: "Retreating your characters costs 1 Grace less.",
  },
  swarzewo: {
    n: "Swarzewo Shrine",
    f: "The Queen of the Polish Sea watches over fishermen. And your team too.",
    t: "Your characters take 10 less damage.",
  },
  brygida: {
    n: "St. Bridget's Basilica",
    f: "An amber altar and the memory of Solidarity. Someone always brings something here.",
    t: "At the start of your turn draw 1 extra card.",
  },
  mikolaj: {
    n: "St. Nicholas' Basilica",
    f: "The Dominicans welcome everyone — even those tired after the Fair.",
    t: "At the end of your turn heal 10 from each of your characters. Retreating costs 1 Grace less.",
  },
  adoracja: {
    n: "Perpetual Adoration Chapel",
    f: "Even the greatest fall silent here. Powers can wait — Someone else is speaking now.",
    t: "While this place is in play, nobody (you too) can use characters' powers.",
  },
  kartuzy: {
    n: "Kartuzy Monastery",
    f: "Memento mori. Carthusians don't need gadgets, only silence.",
    t: "While this place is in play, nobody (you too) can play items.",
  },
  matemblewo: {
    n: "Matemblewo Shrine",
    f: "The Mother welcomes everyone together with their weaknesses.",
    t: "While this place is in play, weaknesses don't work — damage is not doubled.",
  },
  pelplin: {
    n: "Pelplin Cathedral",
    f: "A Gutenberg Bible lies here. The fiends never got past the first page.",
    t: "Your characters' attacks deal +10 damage and your characters take 10 less damage.",
  },
  paradyz: {
    n: "Paradyż Seminary",
    f: "A former Cistercian abbey in Gościkowo. Whoever is formed here isn't broken by just any blow.",
    t: "All Seminarians on Placement and Papal Candidates (the rival's too) are immune to attacks that would deal them over 100 damage.",
  },
  jur: {
    n: "St. George's Cathedral in Lviv",
    f: "A baroque cathedral on a hill above Lviv. On top of the façade St. George is still finishing off the dragon.",
    t: "All saints on the table (the rival's too) take 20 less damage.",
  },
  postulant: {
    n: "Postulant",
    s: "at the gate of the Oliwa monastery",
    f: "Came “for a week, to see”. The porter is already preparing his habit.",
    a: [["Knocking at the Gate", "Draw 1 card."], ["First Vespers"]],
  },
  cysters: {
    n: "Cistercian Brother",
    s: "the Oliwa scriptorium",
    f: "Copies books with a goose quill. He fixes typos with prayer, not correction fluid.",
    a: [["Ora et labora", "This character recovers 20 endurance."]],
    ab: [
      "Scriptorium",
      "Once per turn (from the bench too): put the most recently discarded item from your discard pile into your hand.",
    ],
  },
  opat: {
    n: "Abbot of Oliwa",
    s: "Cistercian abbey in Oliwa",
    f: "The Oliwa organ has over 7,800 pipes. The abbot knows each one by name.",
    a: [
      ["Rule of St. Benedict", "Remove all statuses from this character."],
      ["The Oliwa Organ", "Each of your characters recovers 20 endurance."],
    ],
    ab: ["Enclosure", "Your benched characters take no damage from the rival's attacks."],
  },
  zuch: {
    n: "Cub Scout",
    s: "cub pack",
    f: "He's 9, has 14 badges and not a single clean sock.",
    a: [["Pack Cheer", "Flip a coin. Heads: +10."], ["“Helper” Badge"]],
  },
  harcerz: {
    n: "Scout",
    s: "the parish troop",
    f: "Lights a fire with one match. The second is just in case. The third — for the scoutmaster.",
    a: [["Field Game", "10 damage to each of the rival's benched characters."]],
    ab: [
      "No One Left Behind",
      "Once per turn (from the bench too): put 1 character from your discard pile into your hand — first an evolution of a character in play, then a basic one (if there is room on the bench), and last the one with the most endurance.",
    ],
  },
  harcmistrz: {
    n: "Scoutmaster",
    s: "Be prepared!",
    f: "At his campfire even the fiends sing campfire songs.",
    a: [
      ["Orienteering", "Draw 1 card."],
      ["Great Bonfire", "20 damage to each of the rival's benched characters."],
    ],
    ab: [
      "Campfire",
      "Once per turn (from the bench too): attach 1 Grace from your discard pile to your active character if it lacks energy for its strongest attack, otherwise to the character that lacks the most.",
    ],
  },
  damaszek: {
    n: "Road to Damascus",
    f: "Saul left Jerusalem as a basic. He fell off the horse as Paul — no intermediate stage.",
    t: "Put a stage 2 evolution from your hand onto your basic character (in play since at least the previous turn) — skipping stage 1. Not on a player's first turn.",
  },
  peregrino: {
    n: "Camino Pilgrim",
    s: "with a scallop shell on the backpack",
    f: "Set off from Saint-Jean-Pied-de-Port with a 12-kilo backpack. Carried 6 to Santiago. The rest were “just in case” things.",
    a: [
      ["Buen Camino!", "+10 for each of your other Camino Pilgrims in play."],
      ["A 30 km Stage", "+30 if St. James the Apostle is in your play."],
    ],
  },
  jakub: {
    n: "St. James the Apostle",
    s: "Son of Thunder, patron of pilgrims",
    f: "With Jesus on Mount Tabor, in the Garden of Olives and… on every shell milestone from the Pyrenees to Finisterre.",
    a: [
      ["To the Ends of the Earth", "Draw 1 card."],
      ["Son of Thunder", "+30 for each of your Camino Pilgrims in play."],
    ],
    ab: [
      "Patron of Pilgrims",
      "Works from the bench too: each of your Camino Pilgrims has +30 endurance.",
    ],
  },
  camino: {
    n: "Camino de Santiago",
    f: "Yellow arrows lead the way for 800 km. Every pilgrim still takes one wrong turn — to get coffee.",
    t: "Camino Pilgrims and St. James the Apostle (the rival's too) deal +20 damage and retreat for free.",
  },
  compostela: {
    n: "Santiago de Compostela Cathedral",
    f: "Whoever walks through the Portico of Glory forgets the blisters. For a moment. Then the stairs to the Apostle's tomb remind them.",
    t: "Camino Pilgrims and St. James the Apostle (the rival's too) have +30 endurance and heal 20 at the end of their player's turn.",
  },
  botafumeiro: {
    n: "Botafumeiro",
    f: "53 kilos of silver and incense, 8 tiraboleiros and a flight under the vault at 68 km/h. They say it was once meant to drown out the smell of pilgrims.",
    t: "Each of your characters heals 20, +10 for each Camino Pilgrim and St. James the Apostle in your play. Remove all statuses from your active character.",
  },
  albergue: {
    n: "A Night at the Albergue de Peregrinos",
    f: "Bunk beds, 40 sleeping bags, one shower and a choir of snorers in six languages. The best night of your life.",
    t: "Put up to 2 Camino Pilgrims from your deck onto your bench. Then draw 1 card for each Camino Pilgrim in your play.",
  },
  laska: {
    n: "Grace",
    f: "Free. Always. It's hard to get your head around.",
    t: "Attach to a character (1 per turn). Characters pay for attacks and retreating with Grace.",
  },
  bernadetta: {
    n: "St. Bernadette Soubirous",
    s: "the shepherdess of Lourdes, 19th c.",
    f: "She couldn't read, yet she remembered the Lady's difficult words to the letter.",
    a: [
      ["Rosary by the Gave", "Heal 10 from this character."],
      ["I Am the Immaculate Conception", "Heal 20 from each of your characters."],
    ],
    ab: ["Spring in the Grotto", "Once per turn: heal 30 from your most injured character."],
  },
  biedaczyna: {
    n: "St. Francis of Assisi",
    s: "the Poor Man of Assisi, 13th c.",
    f: "He talked to birds and to a wolf. The strangest part: they listened.",
    a: [
      ["Sermon to the Birds", "Draw 2 cards."],
      ["Brother Wolf of Gubbio", "The rival's active character falls asleep."],
    ],
    ab: ["Peace and All Good", "This character is immune to sleep, being stopped and doubt."],
  },
  izydor: {
    n: "St. Isidore the Farmer",
    s: "a farmer near Madrid, 12th c.",
    f: "Before his master got up, the field was ploughed. Two oxen, two angels and one praying farmer.",
    a: [
      ["Grain for the Birds", "Heal 10 from each of your characters."],
      ["Spring from the Goad", "Flip a coin. Heads: +30 damage."],
    ],
    ab: [
      "Angels at the Plough",
      "Once per turn: attach 1 Grace from your deck to your character that needs it most.",
    ],
  },
};
