// Short real conversations for listening practice.
// Each one opens when you reach its unit. Lines alternate between two speakers.
// zh and ja lines have text (native script) and roman. es and de lines have text only.

function line(who, text, en, roman, lit) {
  const item = { who, text, en };
  if (roman) item.roman = roman;
  if (lit) item.lit = lit;
  return item;
}

export const TALKS = {
  zh: [
    {
      id: "z-restroom",
      unitId: "greetings",
      title: "Bumping into someone",
      scene: "You bump into someone in a busy station, then ask for directions.",
      people: ["You", "Stranger"],
      lines: [
        line("A", "不好意思！", "Sorry!", "Bù hǎoyìsi!", "not / good-feeling"),
        line("B", "沒關係。", "No worries.", "Méi guānxì.", "not-have / connection"),
        line("A", "請問，洗手間在哪裡？", "Excuse me, where's the restroom?", "Qǐngwèn, xǐshǒujiān zài nǎlǐ?", "please / ask / restroom / at / where"),
        line("B", "在那邊，左轉。", "Over there, turn left.", "Zài nàbiān, zuǒ zhuǎn.", "at / that-side / left / turn"),
        line("A", "謝謝！", "Thanks!", "Xièxie!", "thank / thank"),
        line("B", "不客氣。", "You're welcome.", "Bú kèqi.", "not / polite"),
      ],
      question: {
        prompt: "Where is the restroom?",
        options: ["Over there, turn left", "Upstairs", "Over there, turn right", "Straight ahead"],
        answer: 0,
      },
    },
    {
      id: "z-market",
      unitId: "numbers",
      title: "Night market stall",
      scene: "You point at a snack and ask the stall owner the price.",
      people: ["Owner", "You"],
      lines: [
        line("A", "要什麼？", "What'll it be?", "Yào shénme?", "want / what"),
        line("B", "我要這個。多少錢？", "I want this. How much?", "Wǒ yào zhège. Duōshǎo qián?", "I / want / this / how-much / money"),
        line("A", "一個五十。", "Fifty each.", "Yí ge wǔshí.", "one / unit / five / ten"),
        line("B", "兩個。", "Two.", "Liǎng ge.", "two / unit"),
        line("A", "一百塊。要袋子嗎？", "A hundred. Want a bag?", "Yì bǎi kuài. Yào dàizi ma?", "one / hundred / dollar / want / bag / question-particle"),
        line("B", "不用，謝謝。", "No need, thanks.", "Bú yòng, xièxie.", "not / need / thank / thank"),
      ],
      question: {
        prompt: "How much did you pay in total?",
        options: ["NT$100", "NT$50", "NT$200", "NT$150"],
        answer: 0,
      },
    },
    {
      id: "z-boba",
      unitId: "food",
      title: "Ordering bubble tea",
      scene: "At a drink shop counter. Staff ask about sweetness and ice for every drink.",
      people: ["Staff", "You"],
      lines: [
        line("A", "你好，要喝什麼？", "Hi, what would you like to drink?", "Nǐ hǎo, yào hē shénme?", "you / good / want / drink / what"),
        line("B", "一杯珍珠奶茶。", "One bubble milk tea.", "Yì bēi zhēnzhū nǎichá.", "one / cup / pearl / milk-tea"),
        line("A", "甜度冰塊呢？", "Sweetness and ice?", "Tiándù bīngkuài ne?", "sweetness / ice / and-about"),
        line("B", "半糖少冰。", "Half sugar, light ice.", "Bàn táng shǎo bīng.", "half / sugar / less / ice"),
        line("A", "內用還是外帶？", "For here or to go?", "Nèiyòng háishì wàidài?", "inside-use / or / outside-take"),
        line("B", "外帶。", "To go.", "Wàidài.", "outside / take"),
        line("A", "有載具嗎？", "Do you have a carrier barcode?", "Yǒu zàijù ma?", "have / carrier / question-particle"),
        line("B", "沒有。", "No.", "Méiyǒu.", "not-have"),
      ],
      question: {
        prompt: "How did you order it?",
        options: ["Half sugar, light ice, to go", "Full sugar, for here", "No sugar, no ice, to go", "Light sugar, for here"],
        answer: 0,
      },
    },
    {
      id: "z-taxi",
      unitId: "around",
      title: "Taxi to the station",
      scene: "You get in a taxi in Taipei.",
      people: ["Driver", "You"],
      lines: [
        line("A", "去哪裡？", "Where to?", "Qù nǎlǐ?", "go / where"),
        line("B", "臺北車站。", "Taipei Main Station.", "Táiběi chēzhàn.", "Taipei / station"),
        line("A", "好，大概二十分鐘。", "OK, about twenty minutes.", "Hǎo, dàgài èrshí fēnzhōng.", "good / about / two / ten / minute"),
        line("B", "這邊就好。", "Here is fine.", "Zhèbiān jiù hǎo.", "this-side / just / fine"),
        line("A", "一百八十五。", "One eighty-five.", "Yì bǎi bāshíwǔ.", "one / hundred / eight / ten / five"),
        line("B", "可以刷悠遊卡嗎？", "Can I use an EasyCard?", "Kěyǐ shuā Yōuyóu kǎ ma?", "can / swipe / EasyCard / question-particle"),
        line("A", "可以。", "Sure.", "Kěyǐ.", "can"),
      ],
      question: {
        prompt: "How do you pay?",
        options: ["With an EasyCard", "In cash", "With a credit card", "The driver says it's free"],
        answer: 0,
      },
    },
  ],
  ja: [
    {
      id: "j-konbini",
      unitId: "greetings",
      title: "At the convenience store",
      scene: "You buy a bento at a konbini. The clerk asks two quick questions.",
      people: ["Clerk", "You"],
      lines: [
        line("A", "いらっしゃいませ。", "Welcome in.", "Irasshaimase.", "welcome"),
        line("A", "袋はご利用ですか？", "Will you need a bag?", "Fukuro wa go-riyō desu ka?", "bag / topic / use (honorific) / is (polite) / question"),
        line("B", "大丈夫です。", "I'm fine, thanks.", "Daijōbu desu.", "all-right / is (polite)"),
        line("A", "温めますか？", "Shall I heat it up?", "Atatamemasu ka?", "heat (polite) / question"),
        line("B", "はい、お願いします。", "Yes, please.", "Hai, onegaishimasu.", "yes / please"),
        line("A", "ありがとうございました。", "Thank you very much.", "Arigatō gozaimashita.", "thanks / polite (past)"),
      ],
      question: {
        prompt: "What did you say yes to?",
        options: ["Heating the bento", "A bag", "A receipt", "Chopsticks"],
        answer: 0,
      },
    },
    {
      id: "j-ramen",
      unitId: "food",
      title: "Table for one",
      scene: "You walk into a small restaurant and ask what's good.",
      people: ["Staff", "You"],
      lines: [
        line("A", "いらっしゃいませ。何名様ですか？", "Welcome. How many?", "Irasshaimase. Nanmei-sama desu ka?", "welcome / how-many / person (honorific) / is (polite) / question"),
        line("B", "一人です。", "Just one.", "Hitori desu.", "one-person / is (polite)"),
        line("A", "こちらへどうぞ。", "This way, please.", "Kochira e dōzo.", "this-way / toward / go-ahead"),
        line("B", "すみません、おすすめは何ですか？", "Excuse me, what do you recommend?", "Sumimasen, osusume wa nan desu ka?", "excuse-me / recommendation / topic / what / is (polite) / question"),
        line("A", "ラーメンです。", "The ramen.", "Rāmen desu.", "ramen / is (polite)"),
        line("B", "じゃあ、それをお願いします。", "Then I'll have that.", "Jā, sore o onegaishimasu.", "then / that / object / please"),
      ],
      question: {
        prompt: "What did you order?",
        options: ["The ramen they recommended", "Sushi", "Just a beer", "Nothing yet"],
        answer: 0,
      },
    },
    {
      id: "j-platform",
      unitId: "trains",
      title: "Wrong train?",
      scene: "You ask someone on the platform if this train goes to Shinjuku.",
      people: ["You", "Passenger"],
      lines: [
        line("A", "すみません、この電車は新宿に行きますか？", "Excuse me, does this train go to Shinjuku?", "Sumimasen, kono densha wa Shinjuku ni ikimasu ka?", "excuse-me / this / train / topic / Shinjuku / to/at / go (polite) / question"),
        line("B", "いいえ、行きません。三番線です。", "No, it doesn't. It's platform three.", "Iie, ikimasen. San-ban-sen desu.", "no / don't-go (polite) / platform-3 / is (polite)"),
        line("A", "三番線ですね。ありがとうございます。", "Platform three. Thank you.", "San-ban-sen desu ne. Arigatō gozaimasu.", "platform-3 / is (polite) / right? / thanks / polite"),
        line("B", "いえいえ。", "No problem.", "Ie ie.", "no / no"),
      ],
      question: {
        prompt: "Which platform do you need?",
        options: ["Platform 3", "Platform 1", "Platform 5", "This one"],
        answer: 0,
      },
    },
    {
      id: "j-size",
      unitId: "shopping",
      title: "Trying something on",
      scene: "You find a jacket you like in a shop.",
      people: ["You", "Staff"],
      lines: [
        line("A", "すみません、試着してもいいですか？", "Excuse me, can I try this on?", "Sumimasen, shichaku shite mo ii desu ka?", "excuse-me / try-on / do (and) / even-if / okay / is (polite) / question"),
        line("B", "はい、どうぞ。", "Sure, go ahead.", "Hai, dōzo.", "yes / go-ahead"),
        line("A", "もっと大きいサイズはありますか？", "Do you have a bigger size?", "Motto ōkii saizu wa arimasu ka?", "more / big / size / topic / there-is (polite) / question"),
        line("B", "少々お待ちください。", "One moment, please.", "Shōshō omachi kudasai.", "a-moment / wait (honorific) / please"),
        line("B", "こちらです。", "Here you go.", "Kochira desu.", "this-way / is (polite)"),
        line("A", "じゃあ、これをください。カードでお願いします。", "Then I'll take this. By card, please.", "Jā, kore o kudasai. Kādo de onegaishimasu.", "then / this / object / please / card / at/by / please"),
      ],
      question: {
        prompt: "What was the problem with the first one?",
        options: ["It was too small", "Wrong color", "Too expensive", "They don't take cards"],
        answer: 0,
      },
    },
  ],
  es: [
    {
      id: "s-fiesta",
      unitId: "greetings",
      title: "Two friends catch up",
      scene: "Two friends run into each other on the street.",
      people: ["Diego", "Ana"],
      lines: [
        line("A", "¡Qué onda! ¿Cómo estás?", "Hey, what's up! How are you?"),
        line("B", "Bien, ¿y tú?", "Good, you?"),
        line("A", "Todo bien. Oye, ¿vas a la fiesta el sábado?", "All good. Hey, are you going to the party on Saturday?"),
        line("B", "¡Claro! Nos vemos ahí.", "Of course! See you there."),
        line("A", "Sale. Cuídate.", "Cool. Take care."),
      ],
      question: {
        prompt: "What are they talking about?",
        options: ["A party on Saturday", "Work", "A soccer game", "The weather"],
        answer: 0,
      },
    },
    {
      id: "s-comida",
      unitId: "fillers",
      title: "What time is lunch?",
      scene: "Two coworkers figure out when to show up for a family lunch. Listen for the fillers.",
      people: ["Luis", "Marta"],
      lines: [
        line("A", "Este… ¿a qué hora es la comida?", "Um… what time is lunch?"),
        line("B", "Pues, a las tres. Bueno, igual a las tres y media.", "Well, at three. Okay, maybe three thirty."),
        line("A", "O sea, ¿llego a las tres o no?", "I mean, do I get there at three or not?"),
        line("B", "A ver… sí, mejor a las tres.", "Let's see… yeah, better at three."),
      ],
      question: {
        prompt: "When should Luis get there?",
        options: ["At three", "At three thirty", "At noon", "Tomorrow"],
        answer: 0,
      },
    },
    {
      id: "s-renta",
      unitId: "slang",
      title: "Complaining about rent",
      scene: "Two friends vent over a beer.",
      people: ["Beto", "Caro"],
      lines: [
        line("A", "¡No manches! ¿Ya viste cuánto subió la renta?", "No way! Did you see how much the rent went up?"),
        line("B", "¡Híjole! Está carísima.", "Yikes! It's super expensive."),
        line("A", "La neta, necesito otra chamba.", "Honestly, I need another job."),
        line("B", "Ni modo, güey. Otra chela y ya.", "Oh well, dude. Another beer and that's that."),
      ],
      question: {
        prompt: "What's the complaint?",
        options: ["The rent went up", "The beer is bad", "A breakup", "Traffic"],
        answer: 0,
      },
    },
    {
      id: "s-alrato",
      unitId: "plans",
      title: "Making plans",
      scene: "A quick phone call between friends.",
      people: ["Pepe", "Sofi"],
      lines: [
        line("A", "¿Vamos a comer al rato?", "Want to go eat later?"),
        line("B", "Orita no puedo, estoy en la chamba.", "I can't right now, I'm at work."),
        line("A", "¿Y mañana?", "And tomorrow?"),
        line("B", "Sale, mañana a las dos.", "Okay, tomorrow at two."),
        line("A", "Ándale pues.", "Alright then."),
      ],
      question: {
        prompt: "When are they going to eat?",
        options: ["Tomorrow at two", "Later today", "Right now", "On Saturday"],
        answer: 0,
      },
    },
  ],
  de: [
    {
      id: "d-bakery",
      unitId: "count",
      title: "At the bakery",
      scene: "You buy pretzels at a bakery counter.",
      people: ["You", "Baker"],
      lines: [
        line("A", "Hallo! Wie viel kostet eine Brezel?", "Hi! How much is a pretzel?"),
        line("B", "Neunundneunzig Cent.", "Ninety-nine cents."),
        line("A", "Dann nehme ich zwei, bitte.", "Then I'll take two, please."),
        line("B", "Ein Euro achtundneunzig, bitte.", "One ninety-eight, please."),
        line("A", "Danke, tschüss!", "Thanks, bye!"),
      ],
      question: {
        prompt: "How much do you pay in total?",
        options: ["€1.98", "€0.99", "€2.99", "€9.90"],
        answer: 0,
      },
    },
    {
      id: "d-balloon",
      unitId: "sky",
      title: "A red balloon",
      scene: "Two friends in a park spot something in the sky.",
      people: ["Lena", "Jonas"],
      lines: [
        line("A", "Schau mal! Ein roter Luftballon!", "Look! A red balloon!"),
        line("B", "Wo?", "Where?"),
        line("A", "Da oben, am Himmel.", "Up there, in the sky."),
        line("B", "Wow, der fliegt aber hoch.", "Wow, it's flying really high."),
        line("A", "Jetzt ist er weit weg.", "Now it's far away."),
      ],
      question: {
        prompt: "Where is the balloon?",
        options: ["Up in the sky", "Stuck in a tree", "On the ground", "In a shop"],
        answer: 0,
      },
    },
    {
      id: "d-cafe",
      unitId: "greetings",
      title: "Ordering a coffee",
      scene: "You sit down at a café.",
      people: ["Server", "You"],
      lines: [
        line("A", "Hallo! Was darf's sein?", "Hi! What can I get you?"),
        line("B", "Einen Kaffee, bitte.", "A coffee, please."),
        line("A", "Mit Milch?", "With milk?"),
        line("B", "Ja, gerne.", "Yes, please."),
        line("A", "Sonst noch was?", "Anything else?"),
        line("B", "Nein, danke. Das ist alles.", "No thanks. That's all."),
      ],
      question: {
        prompt: "What did you order?",
        options: ["Coffee with milk", "Black coffee", "Tea", "A beer"],
        answer: 0,
      },
    },
    {
      id: "d-song",
      unitId: "about",
      title: "Why German?",
      scene: "Someone at a bar asks where you're from.",
      people: ["Local", "You"],
      lines: [
        line("A", "Woher kommst du?", "Where are you from?"),
        line("B", "Aus den USA. Ich lerne Deutsch.", "From the US. I'm learning German."),
        line("A", "Cool! Warum?", "Cool! Why?"),
        line("B", "Wegen eines Liedes. „99 Luftballons“.", "Because of a song. \"99 Luftballons.\""),
        line("A", "Ach, das Lied kenne ich!", "Oh, I know that song!"),
      ],
      question: {
        prompt: "Why are you learning German?",
        options: ["Because of a song", "For work", "For a trip", "For family"],
        answer: 0,
      },
    },
  ],
};

export function talksFor(courseId) {
  return TALKS[courseId] || [];
}

export function talkById(courseId, talkId) {
  return talksFor(courseId).find((talk) => talk.id === talkId) || null;
}
