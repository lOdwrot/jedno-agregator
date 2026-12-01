import type { CardEn } from "./cards";

/** English wording of the demons' cards. */
export const CARDS_EN_DEMONS: Record<string, CardEn> = {
  drzemka: {
    n: "Snooze Imp",
    f: "Turns off your Sunday alarm. With your own hand.",
    a: [["Five More Minutes", "Flip a coin. Heads: the defender falls asleep."]],
    l: [
      "It never says “don't go to Mass”. It only says “just a moment more”, until the moment becomes the whole morning.",
      "Decide in the evening, not in the morning. Plan your Sunday before the imp wakes up.",
    ],
  },
  odkladanie: {
    n: "Fiend of Putting Off",
    f: "His favourite day is “tomorrow”. It never comes.",
    a: [
      ["I'll Start on Monday", "Flip a coin. Heads: the defender falls asleep."],
      ["I'll Convert Someday"],
    ],
    l: [
      "It pulls your thoughts into the future: “someday I'll pray, someday I'll apologise”. God meets us only in the “now”.",
      "Do one small thing today: one “Our Father”, one text saying sorry.",
    ],
  },
  scroll: {
    n: "Scrolling Devil",
    f: "It took 3 hours from you today. You don't remember a single video.",
    a: [["Endless Feed", "Draw 1 card."], ["Just One More Video"]],
    ab: ["Push Notifications", "Once per turn: draw 1 card."],
    l: [
      "It distracts. It doesn't need sin — it's enough that you have no time or silence left for anything important.",
      "Phone out of the bedroom, app limits and 5 minutes of silence a day just for God.",
    ],
  },
  zniechecenie: {
    n: "Wraith of Discouragement",
    f: "It comes when prayer is dry and whispers that it will always be like this.",
    a: [["What's the Point?", "The defender falls into doubt."]],
    l: [
      "Faith has its ebbs and flows. The wraith insists that an ebb means the end, and no feelings means no God.",
      "Faithfulness matters more than feelings. Keep praying even when you “feel nothing”.",
    ],
  },
  szyderca: {
    n: "Mocking Imp",
    f: "Makes a joke of everything. Especially of what matters.",
    a: [["Haha, Seriously?"]],
    l: [
      "It teaches you to laugh at everything serious. Whoever laughs at everything doesn't have to take anything to heart.",
      "Laugh out of joy, not contempt. You can talk about holy things with humour too — but with respect.",
    ],
  },
  plotka: {
    n: "Gossip Imp",
    f: "“I'm not saying it's true, but…”",
    a: [["Did You Hear That…?", "10 damage to each of the rival's benched characters."]],
    l: [
      "Gossip pretends to be concern or “just information”. It hurts those who aren't there.",
      "Ask: is it true, good and necessary? If not — change the subject.",
    ],
  },
  obmowa: {
    n: "Demon of Slander",
    f: "Knows all the secrets. Mostly the ones that never happened.",
    a: [["Parish Whispers", "20 damage to each of the rival's benched characters."]],
    l: [
      "It turns gossip into a picture of a person. After a few chats you no longer see someone, only a label.",
      "Talk about people as if they were standing next to you. Pray for the one you want to gossip about.",
    ],
  },
  zlosnik: {
    n: "Household Grump",
    f: "Prays for humanity in general. Can't stand his brother in particular.",
    a: [["He Left the Toothpaste Open Again!"]],
    l: [
      "It makes you love “all people” in theory and get irritated by the small habits of those closest to you — mum, sister, roommate.",
      "Practise love on the people you live with. One kind word at dinner is a prayer too.",
    ],
  },
  krytykant: {
    n: "Nitpicking Devil",
    f: "In church he looks at his neighbour's shoes, the lector's haircut and his watch.",
    a: [["Off-Key in the Third Pew", "Discard 1 Grace from the defender."], ["All Hypocrites"]],
    l: [
      "It turns your eyes from the altar to the people: off-key, late, “not right”. Then it's easy to decide the whole community is a mistake.",
      "The Church is a hospital, not a museum of saints. You don't sing perfectly in it either.",
    ],
  },
  pyszalek: {
    n: "Show-off",
    f: "The humblest person in the whole parish. He says so himself.",
    a: [["Selfie with the Altar"]],
    l: [
      "It can make pride even out of humility: “look how modest I am, not like the others”.",
      "Don't count your merits. Humility isn't thinking badly of yourself, it's thinking of yourself less often.",
    ],
  },
  lewiatan: {
    n: "Leviathan of Pride",
    f: "His dictionary has no word “sorry”. Nor “thank you”.",
    a: [["Me, Me and Me Again"]],
    ab: ["Scales of Vanity", "This character takes 20 less damage."],
    l: [
      "Pride puts “me” at the centre. Then God and people become a backdrop, an audience or the competition.",
      "Gratitude is the antidote: every evening name three things you're thankful for.",
    ],
  },
  "wieczne-jutro": {
    n: "Eternal Tomorrow",
    f: "Tomorrow he'll pray, tomorrow he'll apologise, tomorrow he'll start. Tomorrow never comes.",
    a: [["From Monday", "The defender falls asleep."], ["Wasted Years"]],
    l: [
      "Putting things off becomes a way of life. You don't tell God “no” — only “not yet”, for years.",
      "“Now is the acceptable time” (2 Cor 6:2). Choose one thing and do it today, however small.",
    ],
  },
  lawina: {
    n: "Avalanche of Slander",
    f: "It started with “apparently”. It ended with three thousand shares.",
    a: [["Pass It On", "20 damage to each of the rival's benched characters."], ["Comment Storm"]],
    l: [
      "Gossip grows with every share. Nobody feels guilty, because they “only repeated it”.",
      "Stop the avalanche at yourself: don't share, don't add, stand up for the one who isn't there.",
    ],
  },
  smok: {
    n: "Dragon of the Apocalypse",
    f: "Pride in its final form: seven heads, ten horns and not a single “thank you”.",
    a: [["Tail Sweeping the Stars", "10 damage to each of the rival's benched characters."]],
    ab: ["Seven Heads", "This character takes 30 less damage."],
    l: [
      "Mature pride wants to take God's place and wages war on anyone who reminds it that it is only a creature (Rev 12).",
      "The dragon loses to the Woman and the Lamb. Humility, Mary and the Eucharist — there's no room for it there.",
    ],
  },
  porownania: {
    n: "Tempter of Comparisons",
    f: "Shows you other people's holidays. Suddenly your life looks grey.",
    a: [["Hers Is Better", "Flip a coin. Heads: +20."]],
    l: [
      "You compare your backstage with someone else's stage. Envy steals the joy of what you've already received.",
      "Rejoice out loud in other people's happiness. Your path doesn't have to look like someone's Instagram.",
    ],
  },
  mamona: {
    n: "Mammon",
    f: "Promises that the next thing will finally make you happy. And the next. And the next.",
    a: [["70% Off", "Discard 1 Grace from the defender."], ["Just This One More"]],
    ab: [
      "Buy Now, Pay Later",
      "Once per turn: attach 1 Temptation from your hand to your fiend that needs it most.",
    ],
    l: [
      "Money is a good servant, but it wants to be the master. It insists happiness comes “after shopping”.",
      "Share — even a little. Generosity breaks the power of mammon faster than saving.",
    ],
  },
  wybredny: {
    n: "Picky Glutton",
    f: "Doesn't eat much. But everything has to be exactly how he likes it. Or there's a row.",
    a: [["I Just Want a Little", "Heal 20 from this character."]],
    ab: ["Consolation Dessert", "Once per turn: heal 20 from your most injured fiend."],
    l: [
      "Gluttony doesn't always mean overeating. Sometimes it's grumbling that the coffee isn't right and dinner isn't how it should be.",
      "Accept what you're given with gratitude. Thank the person who cooked.",
    ],
  },
  belzebub: {
    n: "Beelzebub, Lord of the Flies",
    f: "Boss of this whole circus. Buzzes until you can't hear anything else.",
    a: [
      ["Buzzing in Your Head", "The defender falls into doubt."],
      ["Swarm", "10 damage to each of the rival's benched characters."],
    ],
    ab: ["Lord of the Flies", "This character takes 10 less damage."],
    l: [
      "Evil is loud and pushy, but not almighty. It wants you to think you've already lost.",
      "“Overcome evil with good” (Rom 12:21). Confession, the Eucharist and community — with them you don't fight alone.",
    ],
  },
  lucyfer: {
    n: "Lucifer, the Fallen Angel",
    f: "He once carried light. He chose to carry only himself.",
    a: [
      ["Non serviam", "Discard 1 Grace from the defending character."],
      ["Fall of the Morning Star", "20 damage to each of the rival's benched characters."],
    ],
    ab: ["Fading Glow", "This character takes 20 less damage."],
    l: [
      "The oldest temptation: “you will be like gods” (Gen 3:5). I decide what is good, and I serve no one.",
      "“Behold, the handmaid of the Lord” (Lk 1:38). Mary's humility crushed the serpent's pride — say “yes” to God in small things.",
    ],
  },
  abaddon: {
    n: "Abaddon the Destroyer",
    f: "Builds nothing. But tears down everything he touches: friendships, families, communities.",
    a: [
      ["Burnt Bridges", "30 damage to each of the rival's benched characters."],
      ["Endless Hatred", "+20 for every 10 damage on this character."],
    ],
    ab: ["Heat of the Abyss", "Fiends' attacks deal +10 damage."],
    l: [
      "Anger promises justice and leaves ruins. Every wrong “justifies” the next one.",
      "“Do not let the sun go down on your anger” (Eph 4:26). Forgiveness breaks the spiral — and you are the first to be free.",
    ],
  },
  acedia: {
    n: "Acedia, the Noonday Demon",
    f: "It comes at high noon, when everything drags. It whispers that nothing will change anyway.",
    a: [
      ["Grey Emptiness", "The defender falls asleep."],
      ["Nothing Makes Sense", "The defender falls into doubt."],
    ],
    ab: [
      "The Eternal “What For?”",
      "This character is immune to statuses (sleep, being stopped, doubt).",
    ],
    l: [
      "The Desert Fathers called it “the noonday demon”: weariness of the good, sadness about spiritual things, escape into nothing.",
      "Keep doing what is small and good — prayer, duty, helping someone. Faithfulness in small things clears the fog.",
    ],
  },
  algorytm: {
    n: "The Algorithm",
    f: "Knows what you want before you do. Because it suggested it to you.",
    t: "Discard 2 cards from your hand. Put a chosen fiend from your deck into your hand.",
    l: [
      "It serves up exactly what hits your weakness — a video, a purchase, a fight in the comments. More and more of the same.",
      "You choose what you watch. Turn off autoplay, clean up who you follow, leave room for silence.",
    ],
  },
  rozpamietywanie: {
    n: "Brooding",
    f: "“Remember what he told you back then…?” You do. Word for word.",
    t: "Put a fiend from your discard pile into your hand.",
    l: [
      "It drags up old grudges and past sins that have already been overcome, and makes you live them all over again.",
      "What you gave to God in confession is forgiven. Don't pick at it — pray for the one who hurt you.",
    ],
  },
  nawyki: {
    n: "Old Habits",
    f: "You threw them out the door. They come back through the window as if nothing happened.",
    t: "Shuffle up to 5 cards from your discard pile into your deck (fiends first, then Temptations).",
    l: [
      "It convinces you that since you fell once, you'll never change anyway — so why fight.",
      "A habit changes in small steps, with a new good in place of the old. A fall isn't the end of the road: get up and keep going.",
    ],
  },
  powiadomienie: {
    n: "Notification",
    f: "Ding! Nothing interesting? Scroll on. Ding!",
    t: "Look at the top card of your deck. Put it into your hand, or discard it and draw a card.",
    l: [
      "Every “ding” pulls you out of prayer, study and conversation — and then another one, and another.",
      "Focus mode for Mass, study and family dinner.",
    ],
  },
  wymowka: {
    n: "Excuse",
    f: "“I don't have time”, “everybody does it”, “it's no big deal”.",
    t: "Heal 30 from your active fiend.",
    l: [
      "An excuse quickly soothes a guilty conscience — before it can teach us anything.",
      "Call things by their name. Honesty with yourself is the beginning of freedom.",
    ],
  },
  falszywy: {
    n: "False Friend",
    f: "“Come on, one party, nobody will know”.",
    t: "Flip a coin. Heads: switch the rival's active character with a chosen character from their bench.",
    l: [
      "Peer pressure pulls us out of the places where we are strong.",
      "A true friend respects your “no”. Keep at least one like-minded person by your side.",
    ],
  },
  hejt: {
    n: "Hate in the Comments",
    f: "Written anonymously at 2 a.m.",
    t: "Discard 1 Grace from the rival's active character.",
    l: [
      "Anonymity suggests that words online don't hurt. They do.",
      "Don't feed hate with an angry reply. Write something good under someone's post.",
    ],
  },
  maraton: {
    n: "Binge-Watching",
    f: "Next episode in 5… 4… 3…",
    t: "Shuffle your hand into your deck and draw 5 cards.",
    l: [
      "Rest is good, but without end it turns into escape.",
      "Decide when to stop before you start. Rest can also be a walk or a conversation.",
    ],
  },
  impreza: {
    n: "All-Night Party",
    f: "Music so loud you can't hear your own thoughts. Or inspirations.",
    t: "While this place is in play, nobody can use characters' powers.",
    l: [
      "Constant noise drowns out the conscience and good inspirations.",
      "Find a few minutes of silence every day — without music or a screen — for prayer.",
    ],
  },
  kabaret: {
    n: "Mocking Cabaret",
    f: "A rosary? Holy water? The audience is already laughing.",
    t: "While this place is in play, nobody can play items.",
    l: [
      "Embarrassment in front of others makes us hide the rosary, the medal and the sign of the cross.",
      "Don't be ashamed of your faith. Wear its signs calmly — without showing off and without fear.",
    ],
  },
  banka: {
    n: "Filter Bubble",
    f: "Everyone thinks the same, so nobody sees their weak points.",
    t: "While this place is in play, weaknesses don't work — damage is not doubled.",
    l: [
      "We surround ourselves only with people who agree with us and stop seeing our own mistakes.",
      "Look for people who will tell you the truth — the uncomfortable one too.",
    ],
  },
  galeria: {
    n: "Sunday at the Mall",
    f: "Air conditioning, special offers and not a single pew to pray in.",
    t: "Fiends' attacks deal +10 damage.",
    l: [
      "Sunday turns into an ordinary day of shopping and errands.",
      "Sunday is a day for God and your loved ones. Do the shopping on Saturday.",
    ],
  },
  reset: {
    n: "The Great Reset",
    f: "A new life from tomorrow. And from the day after, too.",
    t: "Discard your whole hand and draw 7 cards.",
    l: [
      "It tempts you to throw away all your good resolutions at the first stumble and “start from scratch” — someday.",
      "Don't start from scratch — start from now. One stumble doesn't erase the road you've already walked.",
    ],
  },
  influencer: {
    n: "Influencer from Hell",
    f: "“Link in bio, discount code TAR20”.",
    t: "Each player puts their hand on the bottom of their deck and draws as many cards as they still have souls to win.",
    l: [
      "It messes with your head: what's trendy seems true, and what's important seems boring.",
      "Check who recommends something to you and why. Choose role models who live what they say.",
    ],
  },
  czat: {
    n: "Group Chat",
    f: "327 unread messages. Mostly stickers.",
    t: "Draw cards until you have 6 in your hand.",
    l: [
      "The constant buzz of messages leaves no room for thinking and prayer.",
      "Mute the groups that distract you. Reply when you have time — not always right away.",
    ],
  },
  reklama: {
    n: "Advert",
    f: "Today only! (And tomorrow. And forever.)",
    t: "Put a random basic fiend from your deck onto your bench.",
    l: [
      "An advert convinces you of a need that wasn't there a moment ago.",
      "Wait a day before you buy. Ask: do I really need this?",
    ],
  },
  obietnica: {
    n: "False Promise",
    f: "Inside there's a box. And in it, another box.",
    t: "Put 2 Temptations from your deck into your hand.",
    l: [
      "Sin always promises more than it gives: happiness, freedom, acceptance.",
      "Look at the consequences, not the packaging. True good leaves peace, not emptiness.",
    ],
  },
  szef: {
    n: "Toxic Boss",
    f: "“Email sent on Sunday at 11:58 p.m. Reply needed yesterday”.",
    t: "Switch the rival's active character with a chosen character from their bench.",
    l: [
      "Work and duties can pull us away from prayer and from home — always “just this once”.",
      "Your worth doesn't depend on results. Set boundaries: Sunday and time with loved ones are not negotiable.",
    ],
  },
  remont: {
    n: "Neighbour's Renovation",
    f: "A drill, Sunday, 7 a.m. Right in the middle of morning prayer.",
    t: "Flip a coin. Heads: discard 1 Grace from a chosen rival character.",
    l: [
      "Small irritations knock you off balance and take away your peace of heart for the whole day.",
      "Don't let noise take your peace. A sigh to God, a kind word — and you're yourself again.",
    ],
  },
  "ciche-dni": {
    n: "Silent Treatment",
    f: "“Nothing happened”. (It did. And nobody intends to talk about it.)",
    t: "Flip a coin. Heads: the rival's active character is stopped.",
    l: [
      "Offended silence freezes relationships and makes you wait for the other one to take the first step.",
      "“Do not let the sun go down on your anger” (Eph 4:26). Take the first step — apologise.",
    ],
  },
  kompleksy: {
    n: "Insecurities",
    f: "Mirror, filter, comparison. Mirror, filter, comparison.",
    t: "The rival shuffles their hand into their deck and draws 3 cards. You draw 3 cards.",
    l: [
      "It whispers that you're “not enough”: not pretty, clever or popular enough — and that others have it better.",
      "You are created in God's image and loved unconditionally. Give thanks for who you are instead of comparing.",
    ],
  },
  pokusa: {
    n: "Temptation",
    f: "Always looks better from a distance.",
    t: "Powers the fiends' attacks.",
  },
  marazm: {
    n: "Sprite of Apathy",
    f: "Lying under a blanket since Friday. Claims to be “recharging”. The batteries are fine.",
    a: [["Can't Be Bothered", "Flip a coin. Heads: the defender is stopped."]],
    ab: ["Cosy Blanket", "This character takes 10 less damage."],
    l: [
      "It turns rest into escape: day after day flies by “chilling”, and the good that could have been done simply doesn't happen.",
      "Rest is holy, but it has a purpose. Get up, air the room and do one concrete thing for someone else.",
    ],
  },
  obojetnosc: {
    n: "Fiend of Indifference",
    f: "He saw that someone needed help. He figured someone else would surely help.",
    a: [["Not My Business", "Discard 1 Grace from the defending character."], ["A Shrug"]],
    l: [
      "Indifference pretends to be calm: “I don't interfere”, “it's not my business”. That's how the priest and the Levite passed the wounded man on the road to Jericho.",
      "Be like the Samaritan (Lk 10:33): stop, see the person and take the first step, even a small one.",
    ],
  },
  letarg: {
    n: "Lethargy, Keeper of Sleep",
    f: "“Why are you sleeping? Get up and pray” (Lk 22:46). He'd rather you didn't get up.",
    a: [
      ["Lullaby", "The defender falls asleep."],
      ["Hibernation of the Soul", "20 damage to each of the rival's benched characters."],
    ],
    ab: ["Restorative Sleep", "At the end of your turn this character recovers 20 endurance."],
    l: [
      "Spiritual sleep: faith is sort of there, but nothing wakes it up — neither the Word nor someone else's need. The disciples fell asleep in Gethsemane when Jesus needed them most.",
      "“Watch and pray” (Mt 26:41). A fixed time for prayer and a community that wakes you up are better than the strongest coffee.",
    ],
  },
  letni: {
    n: "Spirit of Lukewarmness",
    s: "Rev 3:16",
    f: "Goes to church, but without enthusiasm. Helps, but not too much. Loves — within reason.",
    a: [["Let's Not Overdo It", "The defender falls into doubt."]],
    ab: ["Neither Cold nor Hot", "This character takes 20 less damage."],
    l: [
      "Lukewarmness is half-hearted faith: everything is fine as long as it costs nothing. It doesn't sin greatly, but it doesn't give anything either.",
      "“Would that you were cold or hot” (Rev 3:15). Ask the Holy Spirit for fire and give God something that really costs — time, sacrifice, courage.",
    ],
  },
  wygoda: {
    n: "Fiend of Comfort",
    f: "Has a remote for the TV, the gate and the air con. Still looking for a remote for his conscience.",
    a: [["Remote in Hand"], ["Five More Minutes", "Heal 10 from this character."]],
    l: [
      "A small comfort becomes a habit: instead of visiting someone — I'll send an emoji, instead of helping — “someone else will do it”. From such trifles grows the prince of sloth.",
      "Once a day choose something harder, even if it could be easier: stairs instead of the lift, a call instead of a text, help instead of an excuse.",
    ],
  },
  belfegor: {
    n: "Belphegor, Prince of Comfort",
    f: "In old bestiaries — the prince of sloth. He promises an invention thanks to which nothing will ever need doing again. Not even loving.",
    a: [
      ["Golden Sun Lounger", "Heal 30 from this character."],
      ["A World Without Effort", "The defender falls asleep."],
    ],
    ab: ["Shortcut Inventions", "Once per turn: draw cards until you have 5 cards in your hand."],
    l: [
      "The cult of comfort: everything must be quick, easy and effortless — faith and relationships too. Whatever takes effort starts to seem unnecessary.",
      "Love always costs. Sometimes choose what is harder: getting up earlier, fasting, visiting someone lonely.",
    ],
  },
  wilk: {
    n: "Wolf in Sheep's Clothing",
    s: "Mt 7:15",
    f: "Bleats quite convincingly. Only the teeth don't quite match the fleece.",
    a: [["Sweet Words"], ["Hidden Fangs", "Discard 1 Grace from the defending character."]],
    l: [
      "Evil rarely comes with horns. More often it's nice, smiling and says exactly what you want to hear — just to lure you away from the flock.",
      "“Beware of false prophets” (Mt 7:15). Ask where a piece of advice leads: to God and people — or only to oneself.",
    ],
  },
  niezgoda: {
    n: "Spark of Discord",
    s: "Jas 3:5",
    f: "“How great a forest is set ablaze by such a small fire!” (Jas 3:5). It started with “it wasn't me”.",
    a: [
      ["Word for Word"],
      ["Adding Fuel to the Fire", "Flip a coin. Heads: the defender is stopped."],
    ],
    l: [
      "Every war starts with a spark: a spiteful comment, an eye-roll, “you always…”. A spark dies out by itself — unless someone blows on it.",
      "Don't add wood. Answer gently (Prov 15:1), let go of the last word and pray for the one who annoyed you.",
    ],
  },
  "owczy-ped": {
    n: "Herd Instinct",
    s: "Ex 23:2",
    f: "Nobody knows where the herd is running. But everybody's running, so it must be worth it.",
    a: [["Everyone's Going, So Am I", "The defender falls into doubt."]],
    l: [
      "We do something because “everybody does it” — and no longer ask whether it's good. That's how the spirit of this world is slowly born.",
      "“You shall not follow a crowd to do evil” (Ex 23:2). The courage to be different starts with one “no, thank you”.",
    ],
  },
  fala: {
    n: "Wave from the Abyss",
    s: "Rev 13:1",
    f: "From afar it's just a wave. But something swims beneath it — and grows.",
    a: [["Foaming at the Mouth"], ["High Tide"]],
    ab: [
      "Low Tide",
      "Works from the bench too: retreating each of your characters costs 2 less (several Waves do not stack).",
    ],
    l: [
      "Admiration for power starts innocently: admiring whoever elbows their way through, and a quiet dream of being able to do the same.",
      "“If anyone would be first, he must be servant of all” (Mk 9:35). Admire those who serve, not those who rule.",
    ],
  },
  rog: {
    n: "The Little Horn",
    s: "Dan 7:8",
    f: "The smallest of the horns, but with the loudest mouth (Dan 7:8).",
    a: [
      ["A Mouth Speaking Great Things", "Discard 1 Grace from the defending character."],
      ["Exaltation"],
    ],
    l: [
      "Pride grows with every argument won and every “I was right”. The little horn uproots the others so that only it is seen.",
      "Sometimes admit a mistake out loud and rejoice in someone else's success. That breaks the horn before it becomes the Beast's crown.",
    ],
  },
  raz: {
    n: "Just This Once",
    f: "“Once is like never”. He's said it eleven times already.",
    a: [["Curiosity"], ["One More", "Flip a coin. Heads: the defender is stopped."]],
    l: [
      "Every addiction starts with “just once”, “I'm in control”, “everyone has tried it”. The first time is the easiest to refuse.",
      "Don't negotiate with temptation — just walk away. It's easiest to say “no” at the very beginning, before something starts to own you.",
    ],
  },
  kajdany: {
    n: "Chains of Addiction",
    s: "Mk 5:4",
    f: "First it was a little chain, then a chain. Now it carries you.",
    a: [["Tightened Links", "Flip a coin. Heads: the defender is stopped."], ["Ever Tighter"]],
    l: [
      "A habit becomes a compulsion: you do it though you no longer want to, and you're ashamed to tell anyone. Loneliness tightens the chains the most.",
      "Chains break in the light: tell a confessor, your parents or a friend. Asking for help is courage, not weakness.",
    ],
  },
  bestia: {
    n: "Beast from the Sea",
    s: "Rev 13:1",
    f: "Seven heads, ten horns and a crowd shouting: “Who is like the Beast?” (Rev 13:4).",
    a: [
      ["Mouth Full of Blasphemies", "Discard 1 Grace from the defending character."],
      ["Power over the Nations", "30 damage to each of the rival's benched characters."],
    ],
    ab: ["Mortal Wound Healed", "At the end of your turn this character recovers 40 endurance."],
    l: [
      "The cult of strength and power: we admire whoever is strong and loud, even when they destroy others. Whoever is right “because they can” wins.",
      "Michael means “Who is like God?”. Bow only to God — and take the side of the weaker, not the stronger.",
    ],
  },
  prorok: {
    n: "The False Prophet",
    s: "Rev 13:11",
    f: "Has two horns like a lamb, but speaks like a dragon. Has a ready, comfortable answer to every question.",
    a: [
      ["Mark on the Right Hand", "The defender is stopped."],
      ["Fire from Heaven", "20 damage to each of the rival's benched characters."],
    ],
    ab: ["Great Signs", "While this character is active, no player can play supporters."],
    l: [
      "Religion without the Cross: showy “miracles”, happiness gurus and the slogan “anything goes, as long as it's nice”. Sounds pious, but demands nothing.",
      "“You will know them by their fruits” (Mt 7:16). Test the spirits (1 Jn 4:1): hold on to the Gospel and the Church, not the loudest voice.",
    ],
  },
  legion: {
    n: "Legion",
    s: "Mk 5:9",
    f: "“My name is Legion, for we are many”. No chains could hold him — only one word from Jesus.",
    a: [
      ["Broken Chains", "Attach 1 Temptation from your deck to a benched character."],
      ["Herd over the Cliff", "+10 for every 10 damage on this character."],
    ],
    ab: ["For We Are Many", "Fiends' attacks deal +20 damage."],
    l: [
      "Bondage: addictions and bad habits that in time “own” a person. It lives among the tombs and harms itself (Mk 5:5).",
      "Jesus sets free with one word. Don't be ashamed to ask for help: confession, a spiritual director, community, therapy — freedom is possible.",
    ],
  },
  babilon: {
    n: "Babylon the Great",
    f: "“I sit as a queen and I shall never see mourning” (Rev 18:7). Everything here is for sale — people too.",
    t: "Fiends' attacks deal +20 damage and fiends take 20 less damage.",
    l: [
      "The city of luxury: it tempts with comfort, splendour and the belief that happiness can be bought. Whoever has more is somebody.",
      "“Come out of her, my people” (Rev 18:4). Simplicity, sharing with the poor and Sunday for God — that's your way out of Babylon.",
    ],
  },
  "ojciec-klamstwa": {
    n: "Father of Lies",
    f: "“When he lies, he speaks out of his own character” (Jn 8:44). He only ever tells enough truth for you to believe the rest.",
    t: "The rival shuffles their hand into their deck and draws 2 cards. You draw 5 cards.",
    l: [
      "Half-truths about God, about others and about you: “God doesn't listen to you”, “nobody loves you”, “it doesn't matter anyway”. A lie takes away hope.",
      "“The truth will set you free” (Jn 8:32). Call the lie by its name, check it against God's Word and say it out loud to someone you trust.",
    ],
  },
  "duch-swiata": {
    n: "Spirit of This World",
    s: "1 Cor 2:12",
    f: "It doesn't attack head-on. It simply makes what once shocked us seem normal — our weak points too.",
    a: [["Grey Everyday Life", "The defender falls into doubt."]],
    ab: [
      "Everybody Does It",
      "Works from the bench too: while this character is in play, fiends have no weakness.",
    ],
    l: [
      "The “everybody does it” mentality: we stop seeing sin because it's common, and no longer look for help where we are weak.",
      "“Do not be conformed to this world, but be transformed by the renewal of your mind” (Rom 12:2). An examination of conscience shows the weak spots — and that's where grace works.",
    ],
  },
  jezdziec: {
    n: "Rider on the Red Horse",
    s: "Rev 6:4",
    f: "“Its rider was permitted to take peace from the earth, so that people should slay one another” (Rev 6:4). He gallops faster than you can apologise.",
    a: [["Great Sword", "20 damage to each of the rival's benched characters."]],
    ab: [
      "Spur",
      "Once per turn (from the bench too): attach 1 Temptation from your deck to your fiend that needs it most.",
    ],
    l: [
      "War starts in the heart: at home, online, at the table. Anger winds up fast, and every quarrel adds fuel to the next one.",
      "“Blessed are the peacemakers” (Mt 5:9). Stop the horse before it starts: count to ten, pray and be the first to offer your hand.",
    ],
  },
  kielich: {
    n: "Golden Cup of Babylon",
    f: "Golden on the outside, full of abominations inside (Rev 17:4). Every sip tastes like “a bit more”.",
    t: "Attach 3 Temptations from your deck to one of your fiends.",
    l: [
      "Getting drunk on anything — alcohol, success, pleasure — so as not to feel the emptiness. It gives strength for a moment, then leaves an even greater hunger.",
      "Jesus gives a cup that truly satisfies: the Eucharist. Look for joy that leaves no shame behind.",
    ],
  },
  znamie: {
    n: "Mark of the Beast",
    f: "“So that no one can buy or sell unless he has the mark” (Rev 13:17). A shortcut — as fast and as sloppy as possible.",
    t: "Put a stage 2 evolution from your hand onto your basic fiend (in play since at least the previous turn) — skipping stage 1. Not on a player's first turn.",
    l: [
      "Shortcuts without conversion: belonging “for show”, because it makes it easier to live, buy and be accepted. Whoever wears someone else's mark stops choosing for themselves.",
      "You already wear a mark — the cross of your baptism (Rev 7:3). Don't be ashamed of it and don't trade it for comfort; real change comes step by step, with God.",
    ],
  },
  odgrzewany: {
    n: "Reheated Sin",
    f: "Yesterday's supposedly tastes even better. Supposedly.",
    t: "Attach 1 Temptation from your discard pile to one of your fiends.",
    l: [
      "A sin you've already confessed comes back in your thoughts: “it's no big deal, you know it already”. An old temptation pretends to be safe because it's familiar.",
      "What was given to God in confession is forgiven — don't reheat it. Avoid the occasions that led to the fall, and give thanks for the grace of a new beginning.",
    ],
  },
  nawrot: {
    n: "Relapse into an Old Habit",
    f: "“The dog returns to its own vomit” (2 Pet 2:22). It doesn't sound elegant, because it isn't.",
    t: "Put 2 Temptations from your discard pile into your hand.",
    l: [
      "After the struggle comes tiredness and a whisper: “once won't hurt, you always come back anyway”. Relapse wants you to believe change is impossible.",
      "A fall isn't the end of the road. Get up at once, go to confession, ask someone for support. Conversion isn't a one-off burst, but returning to God every day.",
    ],
  },
  antypapiez: {
    n: "Antipope",
    s: "the Great Western Schism",
    f: "For a while the Church had three popes at once. Each was sure the first one was the real one.",
    a: [
      ["Undermining"],
      ["False Tiara", "If the defender is a pope, it leaves the field at once."],
    ],
    ab: [
      "Defying Peter",
      "If at least one pope is on the table, this character's attacks cost 1 energy less.",
    ],
    l: [
      "Schism: “I know better than the Church”, choosing your own authority and taking offence at Peter when he says something uncomfortable. That's how divisions are born.",
      "“You are Peter, and on this rock” (Mt 16:18). Pray for the pope, hold on to the unity of the Church, and voice criticism with love, not pride.",
    ],
  },
};
