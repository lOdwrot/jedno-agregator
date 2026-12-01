/**
 * The guided part of the tutorial: one step per mechanic. A step either waits for one exact move
 * of the player (`expect`), waits for the demons' turn to end (`until`), or is a short explanation
 * closed with "Dalej". After the last step the player is on their own (the last two souls).
 */
import type { Action } from "../engine/actions";
import { hpLeft, inPlay, nameOf, type Game } from "../engine/state";
import { overlay, tr } from "../i18n/lang";

export interface TutorialStep {
  id: string;
  title: string;
  /** Why it works this way. */
  text: string | ((g: Game) => string);
  /** What to do now — shown as the instruction (steps with `expect`). */
  todo?: string;
  /** The one move this step waits for. */
  expect?: (g: Game, a: Action) => boolean;
  /** Waits for the game (the demons' turn) — the step ends once this holds. */
  until?: (g: Game) => boolean;
  /** Label of the "next" button of an explanation step. */
  next?: string;
}

const handId = (g: Game, uid: number) => g.players.me.hand.find((c) => c.uid === uid)?.cardId;
const fieldId = (g: Game, uid: number) => inPlay(g.players.me).find((c) => c.uid === uid)?.cardId;
const myTurn = (g: Game, turnNo: number) =>
  g.phase === "main" && g.turn === "me" && g.turnNo === turnNo;
const foeName = (g: Game) =>
  g.players.ai.active ? nameOf(g.players.ai.active) : tr("pomiot", "the fiend");
const activeHp = (g: Game) => (g.players.me.active ? hpLeft(g, g.players.me.active) : 0);

export const TUTORIAL_STEPS: readonly TutorialStep[] = [
  {
    id: "welcome",
    title: "Witaj w samouczku!",
    text: "Grasz gotową talią parafii przeciw Chochlikom z kanapy. Wygrywa ten, kto pierwszy ocali 4 dusze — duszę dostajesz za każdą pokonaną postać rywala (za legendarną 2). Przez pierwsze dwie dusze poprowadzę Cię krok po kroku, o dwie ostatnie zawalczysz sam.",
  },
  {
    id: "table",
    title: "Ręka i stół",
    text: "Na dole jest Twoja ręka. Stuknij kartę, by przeczytać jej opis i zobaczyć możliwe ruchy, albo przeciągnij ją na stół. Rywal siedzi u góry, Ty na dole: środek to aktywna postać (walczy), obok ławka — 3 miejsca w rezerwie. W zwykłym pojedynku możesz najpierw raz przetasować rękę, a rzut monetą decyduje, kto zaczyna. Tu zaczynasz Ty.",
  },
  {
    id: "active",
    title: "Wystaw postać do walki",
    text: "Postać podstawową (bez dopisku „rozwój z: …” na karcie) wystawiasz prosto z ręki. Aktywna postać atakuje i przyjmuje ciosy rywala.",
    todo: "Stuknij Ministranta w ręce i wybierz „Wystaw do walki” (albo przeciągnij go na środek stołu).",
    expect: (g, a) => a.type === "chooseActive" && handId(g, a.uid) === "ministrant",
  },
  {
    id: "turn1",
    title: "Twoja pierwsza tura",
    text: (g) =>
      `Pomioty też się rozstawiły: do walki staje ${foeName(g)}, reszta czeka na ławce. Na początku każdej tury dobierasz 1 kartę — właśnie przyszła Łaska. W pierwszej turze gry nikt nie atakuje: to czas, by się rozstawić.`,
  },
  {
    id: "bench",
    title: "Ławka",
    text: "Postacie na ławce czekają w rezerwie. Gdy aktywna zejdzie z pola, jedna z nich ją zastąpi — a gdy na polu nie zostanie Ci nikt, przegrywasz. Ławka to Twoje ubezpieczenie.",
    todo: "Posadź Oazowicza na ławce: stuknij go i wybierz „Posadź na ławce” (albo przeciągnij go na ławkę).",
    expect: (g, a) => a.type === "playBasic" && handId(g, a.uid) === "oazowicz",
  },
  {
    id: "energy",
    title: "Łaska ✨ — energia ataków",
    text: "Każdy atak kosztuje Łaskę — tyle, ile ikon ✨ stoi przy jego nazwie. Na turę dołączasz tylko jedną kartę Łaski, do aktywnej postaci albo do kogoś na ławce. Dołączona Łaska zostaje na postaci.",
    todo: "Dołącz Łaskę do Ministranta: przeciągnij kartę Łaski na niego albo stuknij ją i wybierz „Dołącz do: Ministrant”.",
    expect: (g, a) =>
      a.type === "attach" && handId(g, a.uid) === "laska" && fieldId(g, a.target) === "ministrant",
  },
  {
    id: "item",
    title: "Przedmioty",
    text: "Przedmiotów możesz zagrać w turze, ile chcesz. Medalik od chrzestnej osłoni Ministranta: do Twojej następnej tury każdy cios będzie o 20 słabszy.",
    todo: "Stuknij Medalik od chrzestnej i wybierz „Zagraj kartę”.",
    expect: (g, a) => a.type === "support" && handId(g, a.uid) === "medalik",
  },
  {
    id: "supporter",
    title: "Pomocnicy",
    text: "Pomocnicy to mocniejsze karty wsparcia — ale zagrasz tylko jednego na turę. Zbiórka ministrantów pozwala dobrać 3 karty.",
    todo: "Zagraj Zbiórkę ministrantów.",
    expect: (g, a) => a.type === "support" && handId(g, a.uid) === "zbiorka",
  },
  {
    id: "end1",
    title: "Koniec tury",
    text: "Archikatedrę Oliwską (miejsce) zachowamy na później. W pierwszej turze gry nie wolno atakować, więc to już wszystko.",
    todo: "Stuknij „Zakończ turę” na dolnym pasku.",
    expect: (_, a) => a.type === "endTurn",
  },
  {
    id: "ai2",
    title: "Ruch pomiotów",
    text: "Teraz rywal: dobiera kartę, dołącza Pokusę 🔥 i atakuje. Obserwuj — Medalik powinien zatrzymać cios.",
    until: (g) => myTurn(g, 3),
  },
  {
    id: "shielded",
    title: "Medalik zadziałał",
    text: (g) =>
      `Cios Pyszałka miał siłę 20, ale Medalik odjął 20 — Ministrant ma wciąż ${activeHp(g)} wytrwałości. Zaczyna się Twoja druga tura. Od drugiej tury każdego gracza można rozwijać postacie i atakować.`,
  },
  {
    id: "evolve",
    title: "Ewolucja",
    text: "Animatorka ma na karcie dopisek „rozwój z: Oazowicz”. Kładziesz ją na Oazowicza, który leży na stole co najmniej od poprzedniej tury: postać dostaje więcej wytrwałości, nowe ataki i moc, a dołączona Łaska (i obrażenia) zostają. Nie rozwiniesz postaci w pierwszej turze gry ani tej wystawionej w tej samej turze. Niektóre linie mają dwa stopnie, np. Ministrant → Lektor → Ceremoniarz.",
    todo: "Przeciągnij Animatorkę na Oazowicza albo stuknij ją i wybierz „Rozwiń: Oazowicz”.",
    expect: (g, a) =>
      a.type === "evolve" && handId(g, a.uid) === "animator" && fieldId(g, a.target) === "oazowicz",
  },
  {
    id: "ability",
    title: "Moce",
    text: "Niektóre postacie mają moc. „Ognisko” Animatorki raz na turę dołącza Łaskę prosto z talii — oprócz zwykłej Łaski z ręki — i działa także z ławki. Moc gotowa do użycia ma przycisk „✦ Moc” na karcie.",
    todo: "Stuknij „✦ Moc” na Animatorce (albo stuknij jej kartę i wybierz „Użyj mocy: Ognisko”).",
    expect: (g, a) => a.type === "ability" && fieldId(g, a.target) === "animator",
  },
  {
    id: "energy2",
    title: "Przygotuj następną postać",
    text: "Ognisko dało Ministrantowi drugą Łaskę — tyle kosztuje „Podanie ampułek”. Łaskę z ręki dołącz teraz Animatorce: przyda się w kolejnej turze.",
    todo: "Dołącz Łaskę do Animatorki na ławce.",
    expect: (g, a) =>
      a.type === "attach" && handId(g, a.uid) === "laska" && fieldId(g, a.target) === "animator",
  },
  {
    id: "weakness",
    title: "Słabość",
    text: "Stuknij kartę Pyszałka u góry (jeśli wskazówka ją zasłania, użyj „Zwiń”): ma słabość: 🤝 Służba ×2. Ministrant należy do Służby 🤝, więc zada mu podwójne obrażenia: 30 × 2 = 60 — dokładnie tyle, ile Pyszałek ma wytrwałości (♥). Przyciski ataków na dole pokazują obrażenia już ze słabością.",
  },
  {
    id: "attack1",
    title: "Atak!",
    text: "Atak kończy turę, więc atakuj na końcu — gdy zagrasz już wszystko, co chcesz.",
    todo: "Stuknij przycisk „Podanie ampułek” na dolnym pasku.",
    expect: (g, a) =>
      a.type === "attack" && a.index === 1 && g.players.me.active?.cardId === "ministrant",
  },
  {
    id: "soul1",
    title: "Pierwsza dusza ocalona! 🕊️",
    text: "Pyszałek schodzi z pola — ocalasz duszę! Za każdą duszę bierzesz kartę z puli dusz do ręki. Rywal musiał wystawić do walki postać z ławki — dlatego zawsze warto mieć kogoś w rezerwie.",
  },
  {
    id: "ai4",
    title: "Ruch pomiotów",
    text: "Rywal sadza nowego pomiota na ławce i atakuje. Tym razem Medalik już nie chroni.",
    until: (g) => myTurn(g, 5),
  },
  {
    id: "hurt",
    title: "Ministrant słabnie",
    text: (g) =>
      `Ministrantowi zostało ${activeHp(g)} wytrwałości. Gdyby zszedł z pola, rywal ocaliłby duszę. Animatorka jest silniejsza — przygotujemy ją i wyślemy do walki zamiast niego.`,
  },
  {
    id: "ability2",
    title: "Moc w nowej turze",
    text: "Moc działa raz na turę — w nowej turze znów możesz jej użyć. Ognisko działa też z ławki: Ministrant ma już dość Łaski, więc tym razem dostanie ją sama Animatorka.",
    todo: "Użyj mocy Animatorki (✦ Moc).",
    expect: (g, a) => a.type === "ability" && fieldId(g, a.target) === "animator",
  },
  {
    id: "retreat",
    title: "Wycofanie",
    text: "Raz na turę możesz zamienić aktywną postać z kimś z ławki. Kosztuje to tyle Łaski, ile pokazuje „wycofanie” na karcie (Ministrant: 1 ✨) — ta Łaska idzie na stos odrzuconych. Uśpiona 💤 albo zatrzymana ✋ postać nie może się wycofać.",
    todo: "Stuknij Animatorkę na ławce i wybierz „Zamień z aktywną”.",
    expect: (g, a) => a.type === "retreat" && fieldId(g, a.target) === "animator",
  },
  {
    id: "energy3",
    title: "Trzecia Łaska",
    text: "„Namiot spotkania” kosztuje 3 ✨. Z Łaską z ręki Animatorka będzie gotowa do ataku.",
    todo: "Dołącz Łaskę z ręki do Animatorki.",
    expect: (g, a) =>
      a.type === "attach" && handId(g, a.uid) === "laska" && fieldId(g, a.target) === "animator",
  },
  {
    id: "place",
    title: "Miejsca",
    text: "Miejsce leży na środku stołu i działa, dopóki ktoś nie zagra innego. Archikatedra Oliwska dodaje Twoim atakom +10. Niektóre miejsca obowiązują obu graczy — opis przeczytasz, stukając miejsce na stole.",
    todo: "Zagraj Archikatedrę Oliwską.",
    expect: (g, a) => a.type === "support" && handId(g, a.uid) === "oliwa",
  },
  {
    id: "attack2",
    title: "Atak z miejscem",
    text: (g) =>
      `„Namiot spotkania” zada 70 + 10 z Archikatedry = 80 — więcej niż wytrzyma ${foeName(g)}.`,
    todo: "Zaatakuj „Namiotem spotkania”.",
    expect: (g, a) =>
      a.type === "attack" && a.index === 1 && g.players.me.active?.cardId === "animator",
  },
  {
    id: "free",
    title: "Druga dusza! Teraz grasz sam 🕊️",
    text: "Masz 2 z 4 dusz — o resztę zawalcz sam, rób, co chcesz. Wskazówki: rozwiń Ministranta w Lektora, a potem w Ceremoniarza. Woda święcona leczy 30, a Koło Żywego Różańca — wszystkich. Stany: 💤 uśpiony i ✋ zatrzymany nie atakują ani się nie wycofują, 🌫️ zwątpienie zabiera 10 co turę — znika po ewolucji albo wycofaniu na ławkę. Gdy Twoja aktywna postać zejdzie z pola, stuknij kogoś na ławce. Przebieg walki: 📜 u góry.",
    next: "Gram sam!",
  },
];

type StepText = Pick<TutorialStep, "title" | "text" | "todo" | "next">;

/** English texts of the steps (by id). */
const STEPS_EN: Record<string, StepText> = {
  welcome: {
    title: "Welcome to the tutorial!",
    text: "You play a ready-made parish deck against the Couch Imps. Whoever first saves 4 souls wins — you get a soul for every rival character you knock out (2 for a legendary one). I'll guide you step by step through the first two souls; you'll fight for the last two on your own.",
  },
  table: {
    title: "Hand and table",
    text: "Your hand is at the bottom. Tap a card to read it and see the possible moves, or drag it onto the table. The rival sits at the top, you at the bottom: the middle is the active character (it fights), next to it the bench — 3 places in reserve. In a normal duel you can first reshuffle your hand once, and a coin toss decides who starts. Here you start.",
  },
  active: {
    title: "Send a character to fight",
    text: "You put a basic character (without “evolves from: …” on the card) straight from your hand. The active character attacks and takes the rival's blows.",
    todo: "Tap the Altar Server in your hand and choose “Send out to fight” (or drag it to the middle of the table).",
  },
  turn1: {
    title: "Your first turn",
    text: (g) =>
      `The fiends have set up too: ${foeName(g)} steps up to fight, the rest wait on the bench. At the start of every turn you draw 1 card — a Grace has just arrived. Nobody attacks on the first turn of the game: it's time to set up.`,
  },
  bench: {
    title: "The bench",
    text: "Characters on the bench wait in reserve. When the active one leaves the field, one of them replaces it — and when you have nobody left on the field, you lose. The bench is your insurance.",
    todo: "Put the Oasis Youth on the bench: tap it and choose “Put on the bench” (or drag it onto the bench).",
  },
  energy: {
    title: "Grace ✨ — energy for attacks",
    text: "Every attack costs Grace — as many as there are ✨ icons next to its name. You attach only one Grace card per turn, to the active character or to someone on the bench. Attached Grace stays on the character.",
    todo: "Attach a Grace to the Altar Server: drag the Grace card onto it, or tap it and choose “Attach to: Altar Server”.",
  },
  item: {
    title: "Items",
    text: "You can play as many items in a turn as you like. The Godmother's Medal will shield the Altar Server: until your next turn every blow will be 20 weaker.",
    todo: "Tap the Godmother's Medal and choose “Play the card”.",
  },
  supporter: {
    title: "Supporters",
    text: "Supporters are stronger support cards — but you can play only one per turn. The Altar Servers' Meeting lets you draw 3 cards.",
    todo: "Play the Altar Servers' Meeting.",
  },
  end1: {
    title: "End of turn",
    text: "We'll keep the Oliwa Archcathedral (a place) for later. Attacking isn't allowed on the first turn of the game, so that's all.",
    todo: "Tap “End turn” on the bottom bar.",
  },
  ai2: {
    title: "The fiends' move",
    text: "Now the rival: it draws a card, attaches a Temptation 🔥 and attacks. Watch — the Medal should stop the blow.",
  },
  shielded: {
    title: "The Medal worked",
    text: (g) =>
      `The Show-off's blow had a strength of 20, but the Medal took off 20 — the Altar Server still has ${activeHp(g)} endurance. Your second turn begins. From each player's second turn you can evolve characters and attack.`,
  },
  evolve: {
    title: "Evolution",
    text: "The Youth Leader's card says “evolves from: Oasis Youth”. You put it on the Oasis Youth that has been on the table since at least the previous turn: the character gets more endurance, new attacks and a power, and the attached Grace (and damage) stay. You can't evolve on the first turn of the game, nor a character put down in the same turn. Some lines have two stages, e.g. Altar Server → Lector → Master of Ceremonies.",
    todo: "Drag the Youth Leader onto the Oasis Youth, or tap it and choose “Evolve: Oasis Youth”.",
  },
  ability: {
    title: "Powers",
    text: "Some characters have a power. The Youth Leader's “Campfire” attaches a Grace straight from the deck once per turn — on top of the usual Grace from your hand — and works from the bench too. A power ready to use has a “✦ Power” button on the card.",
    todo: "Tap “✦ Power” on the Youth Leader (or tap its card and choose “Use power: Campfire”).",
  },
  energy2: {
    title: "Prepare the next character",
    text: "Campfire gave the Altar Server a second Grace — that's what “Passing the Cruets” costs. Now attach the Grace from your hand to the Youth Leader: it will come in handy next turn.",
    todo: "Attach a Grace to the Youth Leader on the bench.",
  },
  weakness: {
    title: "Weakness",
    text: "Tap the Show-off's card at the top (if the hint covers it, use “Collapse”): its weakness is 🤝 Service ×2. The Altar Server belongs to Service 🤝, so it deals double damage: 30 × 2 = 60 — exactly the Show-off's endurance (♥). The attack buttons at the bottom already show the damage with the weakness.",
  },
  attack1: {
    title: "Attack!",
    text: "An attack ends the turn, so attack last — once you've played everything you want.",
    todo: "Tap the “Passing the Cruets” button on the bottom bar.",
  },
  soul1: {
    title: "First soul saved! 🕊️",
    text: "The Show-off leaves the field — you save a soul! For every soul you take a card from the soul pile into your hand. The rival had to send a character from the bench to fight — that's why it always pays to have someone in reserve.",
  },
  ai4: {
    title: "The fiends' move",
    text: "The rival puts a new fiend on the bench and attacks. This time the Medal no longer protects.",
  },
  hurt: {
    title: "The Altar Server is weakening",
    text: (g) =>
      `The Altar Server has ${activeHp(g)} endurance left. If it left the field, the rival would save a soul. The Youth Leader is stronger — we'll prepare it and send it to fight instead.`,
  },
  ability2: {
    title: "A power in a new turn",
    text: "A power works once per turn — in a new turn you can use it again. Campfire works from the bench too: the Altar Server already has enough Grace, so this time the Youth Leader gets it herself.",
    todo: "Use the Youth Leader's power (✦ Power).",
  },
  retreat: {
    title: "Retreat",
    text: "Once per turn you can switch the active character with someone on the bench. It costs as much Grace as the card's “retreat” shows (Altar Server: 1 ✨) — that Grace goes to the discard pile. An asleep 💤 or stopped ✋ character can't retreat.",
    todo: "Tap the Youth Leader on the bench and choose “Switch with the active”.",
  },
  energy3: {
    title: "The third Grace",
    text: "“Tent of Meeting” costs 3 ✨. With the Grace from your hand the Youth Leader will be ready to attack.",
    todo: "Attach the Grace from your hand to the Youth Leader.",
  },
  place: {
    title: "Places",
    text: "A place lies in the middle of the table and works until someone plays another one. The Oliwa Archcathedral adds +10 to your attacks. Some places apply to both players — read the text by tapping the place on the table.",
    todo: "Play the Oliwa Archcathedral.",
  },
  attack2: {
    title: "Attack with a place",
    text: (g) =>
      `“Tent of Meeting” deals 70 + 10 from the Archcathedral = 80 — more than ${foeName(g)} can take.`,
    todo: "Attack with “Tent of Meeting”.",
  },
  free: {
    title: "Second soul! Now you play alone 🕊️",
    text: "You have 2 of 4 souls — fight for the rest yourself, do whatever you like. Tips: evolve the Altar Server into a Lector and then into a Master of Ceremonies. Holy Water heals 30, and the Living Rosary Circle heals everyone. Statuses: 💤 asleep and ✋ stopped can't attack or retreat, 🌫️ doubt takes 10 every turn — it goes away after evolving or retreating to the bench. When your active character leaves the field, tap someone on the bench. Battle log: 📜 at the top.",
    next: "I'll play alone!",
  },
};

for (const s of TUTORIAL_STEPS) {
  const en = STEPS_EN[s.id];
  if (en) overlay(s, en);
}
