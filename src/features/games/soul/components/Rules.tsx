import { Link } from "@/ui";
import { ART } from "../data/art";
import { getLang, tr } from "../i18n/lang";
const RULES: [string, string][] = [
  [
    "Cel",
    "Ocal 4 dusze 🕊️ — za każdego pokonanego pomiota dostajesz 1 duszę (za legendarne 2) i kartę do ręki. Wygrywasz też, gdy pomiotom nie zostanie nikt na polu albo gdy na początku swojej tury nie będą mogły dobrać karty.",
  ],
  [
    "Start",
    "Talia ma 50 kart, w tym co najmniej 5 postaci podstawowych. Dobierasz 7 (zawsze z postacią na start), a 4 karty odkładasz jako dusze. Raz możesz przetasować talię i dobrać nową rękę. Potem rzut monetą: orzeł — idziesz pierwszy i pierwszy się rozstawiasz, reszka — drugi. Wybierasz postać podstawową do walki — w pierwszej turze gry nie można atakować.",
  ],
  [
    "Rodzaje kart",
    "Ikonka w lewym górnym rogu karty mówi, czym ona jest: 🌱 postać podstawowa, 🌿 pierwsza ewolucja, 🌳 druga ewolucja, 🎒 przedmiot, 🤝 pomocnik, 🏛️ miejsce, ✨ Łaska (u pomiotów 🔥 Pokusa).",
  ],
  [
    "Twoja tura",
    "Dobierz kartę. Potem w dowolnej kolejności: posadź postacie na ławce (3 miejsca), rozwijaj je (np. Ministrant → Lektor → Ceremoniarz), dołącz 1 Łaskę ✨, zagraj dowolnie przedmiotów, 1 pomocnika i miejsce, raz wycofaj aktywną postać. Atak kończy turę.",
  ],
  [
    "Atak",
    "Atak kosztuje tyle Łask, ile ✨ przy nazwie — Łaski zostają przy postaci. Słabość podwaja obrażenia: np. Pycha 👑 bije mocno w lektorów, a Służba 🤝 w pomioty lenistwa.",
  ],
  [
    "Zapał",
    "Niektóre ataki pozwalają odrzucić Łaski z ręki — każda dodaje obrażenia (np. Kaznodzieja rekolekcyjny: +30 za Łaskę). Przy takim ataku pojawią się dodatkowe przyciski +🔥1, +🔥2… Inne ataki są potężne, ale po nich postać traci dołączone Łaski (np. Pielgrzym na Jasną Górę, św. Maksymilian Kolbe).",
  ],
  [
    "Moce",
    "Niektóre postacie mają moc. Moce stałe działają cały czas (np. mniej obrażeń). Moce aktywne użyjesz raz na turę: stuknij przycisk „✦ Moc” na postaci na stole (albo stuknij postać i wybierz „Użyj mocy”) — np. Pani z kancelarii dobiera karty, Siostra zakonna leczy, Animatorka dokłada Łaskę. Moc można użyć także z ławki. Żadnego papieża nie zagrasz prosto z ręki: każdy papież to ewolucja Kandydata na papieża (jest w podstawowej talii) — połóż kandydata, a w kolejnej turze może zostać np. św. Piotrem, św. Piusem X albo św. Janem Pawłem II. Franciszek, dopóki jest aktywny, raz na turę bierze kandydata z odrzuconych do ręki. Bardzo rzadki przedmiot Przyspieszony Sobór Watykański pozwala ominąć kandydata: odrzuć Łaskę z ręki i posadź wybranego papieża z ręki prosto na ławce. Uwaga na papieży-strażników: dopóki Św. Celestyn V jest aktywną postacią, nikt nie zagrywa przedmiotów, a przy Bł. Piusie IX — pomocników.",
  ],
  [
    "Dobieranie kart",
    "Talia jest duża, więc warto ją szybko przeglądać: Zbiórka ministrantów i Rada parafialna (pomocnicy) dobierają karty, Różaniec pozwala zajrzeć na wierzch talii — wziąć tę kartę albo odrzucić ją i dobrać następną, Ksiądz profesor wymienia całą rękę na 7 nowych, a Ksiądz rzecznik zmusza obu graczy do oddania ręki — dobiera ten, komu zostało więcej dusz do zdobycia. Ogłoszenia parafialne: odrzuć 2 karty z ręki i weź z talii dowolnie wybraną postać.",
  ],
  [
    "Trzy stopnie ewolucji",
    "Niektóre postacie rosną w dwóch krokach: podstawa → pierwsza ewolucja → druga ewolucja (np. Ministrant → Lektor → Ceremoniarz). Tylko w boosterach znajdziesz dwie rzadkie drogi: Postulant → Brat cysters → Opat oliwski oraz Zuch → Harcerz → Harcmistrz. Brat cysters (Skryptorium) i Harcerz (Nikogo nie zostawiamy) raz na turę — także z ławki — biorą z odrzuconych do ręki przedmiot albo postać. Opat oliwski chroni Twoją ławkę przed obrażeniami, a Harcmistrz dokłada Łaskę z odrzuconych. Rzadki przedmiot Droga do Damaszku pozwala położyć drugą ewolucję prosto na postać podstawową — z pominięciem pierwszej.",
  ],
  [
    "Pusta talia",
    "Odrzucone karty same nie wracają do talii — odzyskasz je tylko kartami: Księga parafialna bierze z odrzuconych postać do ręki, a Powrót marnotrawnego syna wtasowuje 5 kart z powrotem do talii (pomioty mają swoje odpowiedniki: Rozpamiętywanie i Stare nawyki). Jeśli na początku tury musisz dobrać kartę, a talia jest pusta — przegrywasz. Uważaj z dobieraniem pod koniec długiej walki (licznik kart pokazuje talia na planszy).",
  ],
  [
    "Stany",
    "💤 Uśpiony — nie atakuje, budzi się po rzucie monetą. ✋ Zatrzymany — traci najbliższą turę ataku. 🌫️ Zwątpienie — 10 obrażeń po każdej turze. Wycofanie i rozwój zdejmują stany.",
  ],
  [
    "Sztuczki pomiotów",
    "Uważaj: Toksyczny szef wyciąga postać z Twojej ławki na pierwszą linię, Remont u sąsiada po rzucie monetą odbiera Łaskę dowolnej Twojej postaci, Ciche dni potrafią ją zatrzymać, a Kompleksy zabierają Ci rękę. Trzymaj na ławce postać gotową do walki i nie wkładaj wszystkich Łask w jedną kartę.",
  ],
  [
    "Poziomy trudności",
    "Chochliki z kanapy są łatwe, Biesy plotkary średnie (ich pierwszy pomiot zaczyna z 1 Pokusą), Legion Pychy trudny, Smocze Zastępy bardzo trudne (ich pierwszy pomiot zaczyna z 2 Pokusami), a Otchłań Upadłych ekstremalna: Lucyfer, Abaddon i Acedia, 2 Pokusy na pierwszym pomiocie od startu i dodatkowa karta co turę. Za to ich talia kończy się szybciej… Otchłań i Tron Bestii mają też przedmioty, które odzyskują Pokusy z odrzuconych: Odgrzewany grzech (dołącza 1 Pokusę do pomiota) i Nawrót starego nałogu (2 Pokusy do ręki). Ponad nimi jest już tylko Tron Bestii — poziom „niepokonany”: Babilon Wielki (+20 do ataków, −20 otrzymywanych obrażeń) i pomocnik Złoty kielich (3 Pokusy naraz). Bestia z morza i Legion (+20 do ataków pomiotów) — najsilniejsze karty w grze — rosną w trzech etapach: Fala z otchłani → Mały róg → Bestia oraz Tylko ten jeden raz → Kajdany nałogu → Legion. Fałszywy Prorok, Jeździec na rudym koniu (co turę dokłada Pokusę z talii), Duch tego świata (dopóki jest w grze — nawet na ławce — pomioty nie mają słabości) i Belfegor nie wchodzą do gry od razu: to ewolucje Wilka w owczej skórze, Iskry niezgody, Owczego pędu i Biesa Wygody — pokonaj formę bazową, zanim urośnie; wszystkie karty witrażowe (+20 wytrwałości, +10 obrażeń), 3 Pokusy na pierwszym pomiocie, dodatkowa karta co turę i piekielna plansza. Najpierw pokonaj Ducha tego świata — wtedy słabości wracają. Prawie nikt go nie pokonał.",
  ],
  [
    "Kolekcja",
    "Za każdą walkę dostajesz talenty (więcej za wygraną i za ocalone dusze) i prawo do 1 boostera. Rzadkość: ● pospolita, ◆ niepospolita, ★ rzadka, 👑 legendarna. Ta sama karta może trafić się złocona ✦ lub witrażowa ❖ — jest wtedy silniejsza. Legendarny Skarbiec Katedry (1000 talentów) zawsze ma kartę rzadką i legendarną. Wyzwanie najtrudniejszych przeciwników kosztuje wpisowe (bardzo trudny 30, ekstremalny 50, niepokonany 100 talentów), ale zwycięstwo nad nimi daje dodatkowo darmowy booster, otwierany od razu po walce — jego edycję losuje tabela szans danego przeciwnika. Z każdym z nich możesz też za darmo potrenować („Trenuj”) — bez wpisowego, ale i bez talentów, boostera i wpisu do statystyk.",
  ],
  [
    "Talia",
    "W zakładce Talia składasz 50 kart: maksymalnie 3 egzemplarze tej samej karty, Łaski bez limitu. Nadmiarowe karty możesz oddać na tacę za talenty.",
  ],
];

const RULES_EN: [string, string][] = [
  [
    "Goal",
    "Save 4 souls 🕊️ — for every fiend you knock out you get 1 soul (2 for legendary ones) and a card into your hand. You also win when the fiends have nobody left on the field or can't draw a card at the start of their turn.",
  ],
  [
    "Start",
    "A deck has 50 cards, including at least 5 basic characters. You draw 7 (always with a character to start) and put 4 cards aside as souls. You may shuffle your deck once and draw a new hand. Then the coin toss: heads — you go first and set up first, tails — you go second. You choose a basic character to fight — nobody can attack on the first turn of the game.",
  ],
  [
    "Card types",
    "The icon in the top-left corner of a card tells you what it is: 🌱 basic character, 🌿 stage 1 evolution, 🌳 stage 2 evolution, 🎒 item, 🤝 supporter, 🏛️ place, ✨ Grace (for the fiends 🔥 Temptation).",
  ],
  [
    "Your turn",
    "Draw a card. Then, in any order: put characters on the bench (3 places), evolve them (e.g. Altar Server → Lector → Master of Ceremonies), attach 1 Grace ✨, play any number of items, 1 supporter and a place, and retreat your active character once. Attacking ends the turn.",
  ],
  [
    "Attack",
    "An attack costs as many Graces as there are ✨ next to its name — the Graces stay on the character. A weakness doubles the damage: e.g. Pride 👑 hits lectors hard, and Service 🤝 hits the fiends of sloth.",
  ],
  [
    "Zeal",
    "Some attacks let you discard Graces from your hand — each one adds damage (e.g. Retreat Preacher: +30 per Grace). Such an attack gets extra buttons +🔥1, +🔥2… Other attacks are powerful, but afterwards the character loses its attached Graces (e.g. Pilgrim to Jasna Góra, St. Maximilian Kolbe).",
  ],
  [
    "Powers",
    "Some characters have a power. Constant powers work all the time (e.g. less damage). Active powers can be used once per turn: tap the “✦ Power” button on the character on the table (or tap the character and choose “Use power”) — e.g. the Parish Office Lady draws cards, the Religious Sister heals, the Youth Leader adds a Grace. Powers work from the bench too. You can't play any pope straight from your hand: every pope is an evolution of the Papal Candidate (it's in the starter deck) — put down the candidate, and next turn it can become e.g. St. Peter, St. Pius X or St. John Paul II. Francis, while active, takes a candidate from the discard pile into your hand once per turn. The very rare item Express Vatican Council lets you skip the candidate: discard a Grace from your hand and put the chosen pope from your hand straight onto the bench. Watch out for the guardian popes: while St. Celestine V is the active character nobody plays items, and with Bl. Pius IX — supporters.",
  ],
  [
    "Drawing cards",
    "The deck is big, so it pays to go through it fast: the Altar Servers' Meeting and the Parish Council (supporters) draw cards, the Rosary lets you look at the top of your deck — take that card, or discard it and draw the next one, the Professor Priest swaps your whole hand for 7 new cards, and the Spokesman Priest makes both players give up their hand — whoever has more souls left to win draws more. Parish Announcements: discard 2 cards from your hand and take any character you choose from your deck.",
  ],
  [
    "Three stages of evolution",
    "Some characters grow in two steps: basic → stage 1 → stage 2 (e.g. Altar Server → Lector → Master of Ceremonies). Only in boosters will you find two rare lines: Postulant → Cistercian Brother → Abbot of Oliwa and Cub Scout → Scout → Scoutmaster. The Cistercian Brother (Scriptorium) and the Scout (No One Left Behind) once per turn — from the bench too — take an item or a character from the discard pile into your hand. The Abbot of Oliwa protects your bench from damage, and the Scoutmaster adds a Grace from the discard pile. The rare item Road to Damascus lets you put a stage 2 evolution straight onto a basic character — skipping stage 1.",
  ],
  [
    "Empty deck",
    "Discarded cards never go back into the deck by themselves — you only get them back with cards: the Parish Register takes a character from the discard pile into your hand, and the Return of the Prodigal Son shuffles 5 cards back into the deck (the fiends have their counterparts: Brooding and Old Habits). If you must draw a card at the start of your turn and your deck is empty — you lose. Be careful with drawing near the end of a long battle (the deck on the board shows its card count).",
  ],
  [
    "Statuses",
    "💤 Asleep — can't attack, wakes up after a coin flip. ✋ Stopped — loses its next attack turn. 🌫️ Doubt — 10 damage after every turn. Retreating and evolving remove statuses.",
  ],
  [
    "Fiends' tricks",
    "Careful: the Toxic Boss drags a character from your bench to the front line, the Neighbour's Renovation takes a Grace from any of your characters after a coin flip, the Silent Treatment can stop it, and Insecurities take your hand away. Keep a character ready to fight on the bench and don't put all your Graces on one card.",
  ],
  [
    "Difficulty levels",
    "The Couch Imps are easy, the Gossiping Fiends medium (their first fiend starts with 1 Temptation), the Legion of Pride hard, the Dragon Hosts very hard (their first fiend starts with 2 Temptations), and the Abyss of the Fallen extreme: Lucifer, Abaddon and Acedia, 2 Temptations on the first fiend from the start and an extra card every turn. On the other hand, their deck runs out faster… The Abyss and the Throne of the Beast also have items that recover Temptations from the discard pile: Reheated Sin (attaches 1 Temptation to a fiend) and Relapse into an Old Habit (2 Temptations into the hand). Above them there's only the Throne of the Beast — the “undefeated” level: Babylon the Great (+20 to attacks, −20 damage taken) and the supporter Golden Cup (3 Temptations at once). The Beast from the Sea and Legion (+20 to the fiends' attacks) — the strongest cards in the game — grow in three stages: Wave from the Abyss → The Little Horn → Beast and Just This Once → Chains of Addiction → Legion. The False Prophet, the Rider on the Red Horse (adds a Temptation from the deck every turn), the Spirit of This World (while it is in play — even on the bench — fiends have no weakness) and Belphegor don't come into play right away: they are evolutions of the Wolf in Sheep's Clothing, the Spark of Discord, the Herd Instinct and the Fiend of Comfort — beat the base form before it grows; all cards stained glass (+20 endurance, +10 damage), 3 Temptations on the first fiend, an extra card every turn and an infernal board. Beat the Spirit of This World first — then weaknesses come back. Almost nobody has beaten it.",
  ],
  [
    "Collection",
    "Every battle gives you talents (more for a win and for souls saved) and the right to 1 booster. Rarity: ● common, ◆ uncommon, ★ rare, 👑 legendary. The same card can come gilded ✦ or stained-glass ❖ — it is stronger then. The legendary Cathedral Treasury (1000 talents) always has a rare and a legendary card. Challenging the toughest opponents costs an entry fee (very hard 30, extreme 50, undefeated 100 talents), but beating them also gives a free booster, opened right after the battle — its edition is drawn from that opponent's odds table. You can also practise against each of them for free (“Practise”) — no fee, but also no talents, booster or record.",
  ],
  [
    "Deck",
    "In the Deck tab you build 50 cards: at most 3 copies of the same card, Graces without limit. Spare cards can be given to the collection plate for talents.",
  ],
];

/** Short rules (inspired by trading card games) and credits of the illustrations. */
export function Rules() {
  const credits = Object.entries(ART);
  return (
    <div className="flex max-w-3xl flex-col gap-6">
      <dl className="grid gap-3">
        {(getLang() === "en" ? RULES_EN : RULES).map(([t, d]) => (
          <div key={t} className="rounded-card bg-surface p-4 shadow-card">
            <dt className="font-display font-extrabold text-navy">{t}</dt>
            <dd className="mt-1 text-ink">{d}</dd>
          </div>
        ))}
      </dl>
      {credits.length > 0 && (
        <section aria-labelledby="soul-credits" className="rounded-card bg-surface p-4 shadow-card">
          <h3 id="soul-credits" className="font-display font-extrabold text-navy">
            {tr("Źródła ilustracji", "Illustration sources")}
          </h3>
          <p className="mt-1 text-sm text-ink-muted">
            {tr(
              "Obrazy i zdjęcia pochodzą z Wikimedia Commons (domena publiczna lub wolne licencje). Zostały przycięte i zmniejszone. Pozostałe ilustracje kart zostały narysowane specjalnie dla tej gry.",
              "Paintings and photos come from Wikimedia Commons (public domain or free licences). They have been cropped and resized. The other card illustrations were drawn especially for this game.",
            )}
          </p>
          <ul className="mt-2 flex flex-col gap-1 text-sm">
            {credits.map(([key, c]) => (
              <li key={key}>
                <Link to={c.url}>{c.title}</Link> — {c.author}, {c.license}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
