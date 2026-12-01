/** English texts of the computer opponents (names, the uncle's letters, morals). */
export interface OpponentEn {
  name: string;
  letter: { greeting: string; body: string[]; signature: string };
  moral: string;
}

export const OPPONENTS_EN: Record<string, OpponentEn> = {
  kanapa: {
    name: "Couch Imps",
    letter: {
      greeting: "My dear Tarling,",
      body: [
        "you write that your charge was in church again on Sunday and that he “prayed sincerely”. Don't panic. You don't have to turn him into a villain straight away — that's tiring and, worse, it wakes up the conscience.",
        "A couch, a phone and the word “tomorrow” will do. Let him not reject God — let him merely put Him off until later. Let him go downhill in tiny steps, comfortably and without jolts — then he won't notice a thing.",
      ],
      signature: "Your loving Uncle Brimstache",
    },
    moral:
      "Most often we're tempted not by great evil but by a small “later”. A good decision made today is stronger than a great resolution for someday.",
  },
  plotkary: {
    name: "Gossiping Fiends",
    letter: {
      greeting: "Tarling, you complete amateur,",
      body: [
        "Your charge has started going to a community. Dreadful. But all is not lost: let him look not at the altar but at the people next to him. That one sings off-key, that one has a strange coat, and the lector stutters.",
        "And at home? Let him pray for “all humanity” and get angry at his mother over every trifle. A well-served piece of gossip at dinner will do more than a hundred temptations at once.",
      ],
      signature: "Your impatient Uncle Brimstache",
    },
    moral:
      "A community is made of imperfect people — just like you. Love begins with those closest to us, and the tongue can build up or wound.",
  },
  pycha: {
    name: "Legion of Pride",
    letter: {
      greeting: "Tarling, last chance,",
      body: [
        "I hear your charge has become… humble. Splendid! Now just whisper to him how humble he is. Let him boast of it, if only to himself — and he's ours.",
        "Throw in comparing himself with others, a little shopping to cheer up and the conviction that he can manage on his own. I've also called for reinforcements from the very top. I mean, from the very bottom.",
      ],
      signature: "Uncle Brimstache (in a bad mood, as always)",
    },
    moral:
      "Pride even dresses up as humility. The best defence is gratitude and looking more at God and others than at yourself.",
  },
  zastepy: {
    name: "Dragon Hosts",
    letter: {
      greeting: "Tarling, don't you dare report another defeat,",
      body: [
        "The Legion came back battered, and your charge still thanks God for every trifle. Time for the Hosts. Gossip will grow into an avalanche of slander, and a little pride — into a seven-headed dragon.",
        "This time we'll play a well-tuned deck. Wrath and pride shoulder to shoulder: let him take offence at people and at the same time think himself better than them. And when he gets tired, the Sprite of Apathy awaits him with a cosy blanket, and the Spirit of Lukewarmness — “let's not overdo it”. The board is watching.",
      ],
      signature: "Uncle Brimstache (with a postscript: “final warning”)",
    },
    moral:
      "Wrath and pride feed each other: whoever feels better easily takes offence — and then tired indifference is all that's left. Forgiveness, humility and a little zeal put out these fires before they grow into a dragon.",
  },
  otchlan: {
    name: "Abyss of the Fallen",
    letter: {
      greeting: "Tarling, step aside,",
      body: [
        "Since you and your imps can't cope, the board will take care of it. Your charge draws card after card as if he had endless time. He doesn't. We'll make his deck run out faster than his patience.",
        "We need no handicaps — a well-built deck is enough. Wrath, pride and the whole court of sloth at once — the Sprite of Apathy spreads out its blanket, and the Fiend of Indifference is already shrugging. Nobody can stand that. Well, almost nobody. But we don't talk about That One.",
      ],
      signature: "The Council of the Abyss (minutes taken by Uncle Brimstache)",
    },
    moral:
      "Evil can be loud and overwhelming, but it is not almighty. Nobody fights alone: prayer, the sacraments and community are stronger than the most dangerous temptation.",
  },
  niepokonany: {
    name: "Throne of the Beast",
    letter: {
      greeting: "To the little worm called Tarling — and to you who are reading this,",
      body: [
        "The Council of the Abyss has been dissolved. Too soft. From today I write. My cards are stained glass, because I steal everything beautiful — it makes them tougher and they hit harder. And I make no secret of it: every turn I draw two cards and you draw one, because in Babylon there's always “more”.",
        "The Beast from the Sea heals its wounds, the Prophet shuts your mouth, the Rider on the Red Horse charges us up faster than you can blink, and the Spirit of This World makes us have no weak points. Legion… well, we are many. They call me “Undefeated” and nobody has proved otherwise yet. That Lamb doesn't count. Don't mention the Lamb in front of me.",
      ],
      signature: "The Throne of the Beast (Uncle Brimstache has nothing more to say)",
    },
    moral:
      "Evil likes to call itself undefeated, but the last word does not belong to it: “the Lamb will conquer them, for he is Lord of lords and King of kings” (Rev 17:14). Even when you lose a battle — the war is already won.",
  },
  idealny: {
    name: "The Ideal Opponent",
    letter: {
      greeting: "Dear Customer (formerly: Tarling),",
      body: [
        "The Abyss Laboratory proudly presents a prototype: an opponent with no fixed deck. Before you sit down at the table we'll look through your cards, then secretly play hundreds of trial duels — and keep only the demons that know best where it hurts you.",
        "No tricks: ordinary cards, one draw per turn, the same rules as yours. Simply a made-to-measure deck. Be warned this is an experimental version — if something blows up, it was a test.",
      ],
      signature: "The Abyss Laboratory, research and development",
    },
    moral:
      "Temptation knows our weak points and loves to aim at them. But God knows us even better — and does not let us be tempted beyond our strength (1 Cor 10:13). Change your deck, change your habits: even a perfectly matched opponent is not almighty.",
  },
};

/** Difficulty labels (the Polish key stays the data key for stats and XP). */
export const DIFFICULTY_EN: Record<string, string> = {
  łatwy: "easy",
  średni: "medium",
  trudny: "hard",
  "bardzo trudny": "very hard",
  ekstremalny: "extreme",
  niepokonany: "undefeated",
  eksperymentalny: "experimental",
};
