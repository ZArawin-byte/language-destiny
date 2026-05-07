/* ═══════════════════════════════════════
   LANGUAGE DESTINY — quiz.js
   6 languages: Arabic, Mandarin, Japanese,
   Spanish, French, Portuguese
═══════════════════════════════════════ */

// ── QUESTIONS ──────────────────────────────────────────────
// Each option scores multiple languages to find the best fit
// Keys: ar=Arabic, zh=Mandarin, ja=Japanese, es=Spanish, fr=French, pt=Portuguese

const questions = [
  {
    text: "It's 11pm. You're stuck on something hard. What actually happens?",
    sub: "Be honest. No one's watching.",
    options: [
      {
        main: "I close it — but I'm back tomorrow, quietly determined.",
        hint: "Rest is part of the work.",
        scores: { zh: 2, ja: 2, ko: 1, fr: 1 }
      },
      {
        main: "I get frustrated but try one more angle before sleeping.",
        hint: "Stubborn is my middle name.",
        scores: { ar: 2, es: 2, pt: 1 }
      },
      {
        main: "I look for a human explanation — video, friend, anything.",
        hint: "I think better in dialogue.",
        scores: { ar: 2, es: 1, pt: 2 }
      },
      {
        main: "I sit with the confusion. Understanding will come.",
        hint: "I trust the process more than the timeline.",
        scores: { ja: 3, fr: 2, ko: 2, zh: 1 }
      }
    ]
  },
  {
    text: "Your mornings — what do they really look like?",
    sub: "The morning tells the truth about who you are.",
    options: [
      {
        main: "Quiet. Something warm to drink. Stillness before the world.",
        hint: "Silence feels necessary, not empty.",
        scores: { ja: 2, zh: 2, ko: 2, fr: 1 }
      },
      {
        main: "Music or a podcast immediately. Noise is my comfort.",
        hint: "Silence makes me restless.",
        scores: { ar: 2, es: 2, pt: 2 }
      },
      {
        main: "Intentional. I plan my day, move through it with purpose.",
        hint: "Structure gives me energy.",
        scores: { zh: 2, ko: 1, ja: 1, fr: 1 }
      },
      {
        main: "Chaotic and warm — coffee, messages, whatever happens.",
        hint: "Spontaneity is part of the joy.",
        scores: { es: 2, pt: 3, ar: 1 }
      }
    ]
  },
  {
    text: "When you travel — or imagine travelling — what pulls you in?",
    sub: "Your answer is a map of your inner world.",
    options: [
      {
        main: "The food. I want to eat exactly what locals eat and understand why.",
        hint: "A culture lives in its flavors.",
        scores: { zh: 2, ja: 2, ko: 2, es: 1, pt: 1 }
      },
      {
        main: "The chaos and the people. Markets, noise, conversations.",
        hint: "I want to feel the city's pulse.",
        scores: { ar: 2, es: 2, pt: 2 }
      },
      {
        main: "The history. Old cities, ruins, the weight of what happened here.",
        hint: "I want to touch what lasted.",
        scores: { ar: 2, fr: 2, ja: 1 }
      },
      {
        main: "The aesthetic. Architecture, art, how things are composed.",
        hint: "I process the world visually.",
        scores: { fr: 3, ja: 2, ko: 1, zh: 1 }
      }
    ]
  },
  {
    text: "When something challenges your sense of self — what happens?",
    sub: "Language reshapes you. This question matters.",
    options: [
      {
        main: "I sit with it quietly. Change happens slowly, internally.",
        hint: "I transform in private.",
        scores: { ja: 3, zh: 2, ko: 1, fr: 1 }
      },
      {
        main: "I want to talk it through. Processing out loud is how I understand.",
        hint: "I need witnesses to my growth.",
        scores: { ar: 2, es: 2, pt: 2 }
      },
      {
        main: "I research obsessively. I need to understand all angles first.",
        hint: "Knowledge makes the unfamiliar safe.",
        scores: { zh: 2, fr: 2, ko: 2, ja: 1 }
      },
      {
        main: "I lean in. Discomfort usually means I'm on the right path.",
        hint: "Challenge is a compass for me.",
        scores: { ar: 2, pt: 2, es: 1 }
      }
    ]
  },
  {
    text: "What does your relationship with other people look like?",
    sub: "Language is a social act. This tells us a lot.",
    options: [
      {
        main: "I have a few deep relationships. Quality over quantity, always.",
        hint: "I invest deeply in the few.",
        scores: { ja: 3, fr: 2, ko: 1, zh: 1 }
      },
      {
        main: "I love people — new friends, wide circles, energy from others.",
        hint: "I recharge around people.",
        scores: { ar: 2, es: 3, pt: 2 }
      },
      {
        main: "A mix — I'm social but need real alone time to reset.",
        hint: "Ambivert is the most accurate word.",
        scores: { zh: 2, fr: 2, ko: 1, pt: 1 }
      },
      {
        main: "I connect deeply through ideas — intellectual intimacy.",
        hint: "The best conversations change how I think.",
        scores: { fr: 3, zh: 2, ar: 1 }
      }
    ]
  },
  {
    text: "What keeps you going when something is genuinely hard?",
    sub: "This is the 'I don't give up' question. What's the real fuel?",
    options: [
      {
        main: "A deep personal 'why' that I return to when things are rough.",
        hint: "Purpose over mood.",
        scores: { ar: 3, pt: 2, es: 1 }
      },
      {
        main: "Seeing tiny proof of progress, even if it's slow.",
        hint: "Evidence keeps me in motion.",
        scores: { zh: 2, ja: 2, ko: 2, fr: 1 }
      },
      {
        main: "The vision of who I'll be when I've mastered it.",
        hint: "I run toward a future self.",
        scores: { es: 2, pt: 2, fr: 1 }
      },
      {
        main: "Pure stubbornness. I refuse to let a thing beat me.",
        hint: "It becomes personal.",
        scores: { ar: 2, ja: 2, zh: 1 }
      }
    ]
  },
  {
    text: "How do you feel about a completely new writing system — characters or a new script?",
    sub: "Some languages demand you relearn how to see words.",
    options: [
      {
        main: "Characters feel like unlocking a code — I'm drawn to that.",
        hint: "Visual pattern systems excite me.",
        scores: { zh: 3, ko: 3, ja: 2 }
      },
      {
        main: "A flowing new script feels romantic, almost poetic.",
        hint: "I love the idea of writing differently.",
        scores: { ar: 3, ja: 1 }
      },
      {
        main: "I'd prefer to start with familiar alphabet letters.",
        hint: "I want to sprint before I crawl.",
        scores: { es: 3, pt: 3, fr: 2 }
      },
      {
        main: "Intimidating but thrilling — that tension is exactly why I'd try.",
        hint: "Fear and excitement feel the same to me.",
        scores: { ja: 2, ko: 1, zh: 1, ar: 1 }
      }
    ]
  },
  {
    text: "What does your phone mostly have on it?",
    sub: "Your apps are an honest personality test.",
    options: [
      {
        main: "Note apps, trackers, organised lists of things.",
        hint: "I like my thoughts stored somewhere.",
        scores: { zh: 2, ja: 2, ko: 1, fr: 1 }
      },
      {
        main: "Social apps, messaging threads, content — I stay connected.",
        hint: "My phone is a bridge to people.",
        scores: { ar: 2, es: 2, pt: 2 }
      },
      {
        main: "Podcasts, playlists, YouTube — always listening to something.",
        hint: "Audio is my default mode.",
        scores: { ar: 2, es: 1, pt: 1 }
      },
      {
        main: "Design, art, aesthetic curation — visuals and inspiration.",
        hint: "I collect beautiful things.",
        scores: { fr: 3, ja: 2, ko: 1, zh: 1 }
      }
    ]
  },
  {
    text: "Someone gives you a compliment. What's your honest reaction?",
    sub: "This tells us how you relate to expression and emotion.",
    options: [
      {
        main: "I deflect or keep it brief — gratitude but understated.",
        hint: "I'm not comfortable with effusiveness.",
        scores: { ja: 3, zh: 2, ko: 1, fr: 1 }
      },
      {
        main: "I receive it warmly and give one back — connection matters.",
        hint: "Warmth is mutual.",
        scores: { ar: 2, es: 2, pt: 3 }
      },
      {
        main: "I feel it deeply but might not show it fully.",
        hint: "Internal and external rarely match.",
        scores: { fr: 2, zh: 2, ko: 2, ja: 1 }
      },
      {
        main: "I light up. I express freely — I love the emotional exchange.",
        hint: "I wear my heart publicly.",
        scores: { es: 3, ar: 2, pt: 2 }
      }
    ]
  },
  {
    text: "What kind of content do you actually consume when no one's watching?",
    sub: "Be honest. This reveals more than you think.",
    options: [
      {
        main: "Documentaries, history, deep-dive analyses.",
        hint: "I want to understand how things work.",
        scores: { zh: 2, fr: 2, ar: 1, ja: 1, ko: 1 }
      },
      {
        main: "Music, dance, food content — sensory joy.",
        hint: "I'm drawn to beauty through the senses.",
        scores: { es: 3, pt: 2, ar: 1 }
      },
      {
        main: "Design, fashion, architecture, art — visuals and aesthetics.",
        hint: "I live in the visual register.",
        scores: { ja: 2, fr: 3, zh: 1 }
      },
      {
        main: "Real people — storytelling, podcasts, human experiences.",
        hint: "I'm endlessly interested in human lives.",
        scores: { ar: 2, pt: 2, es: 1, ko: 1 }
      }
    ]
  },
  {
    text: "One year. All expenses paid. Where do you feel pulled to live?",
    sub: "Don't think. Feel.",
    options: [
      {
        main: "Marrakech or Cairo — the call to prayer, the souks, the heat.",
        hint: "The Arab world calls something in me.",
        scores: { ar: 2 }
      },
      {
        main: "Shanghai or Chengdu — ancient-modern contrast, the pace, the food.",
        hint: "East Asia pulls me in a particular way.",
        scores: { zh: 3, ja: 1 }
      },
      {
        main: "Kyoto or Tokyo — the quiet precision and the beautiful chaos.",
        hint: "Japan feels like a world I need to understand.",
        scores: { ja: 2 }
      },
      {
        main: "Barcelona, Mexico City, Buenos Aires — the energy, the life.",
        hint: "The Spanish-speaking world feels alive to me.",
        scores: { es: 3, pt: 1 }
      },
      {
        main: "Paris, Dakar, Montréal — something about French culture pulls.",
        hint: "France is a feeling, not just a country.",
        scores: { fr: 2 }
      },
      {
        main: "Lisbon, São Paulo, Rio — fado, bossa nova, warmth.",
        hint: "Portuguese has a beauty I can't explain.",
        scores: { pt: 2 }
      },
      {
        main: "Seoul or Busan — neon, mountains, hangang nights, the pulse of it all.",
        hint: "Korean culture pulls something specific in me.",
        scores: { ko: 2 }
      }
    ]
  },
  {
    text: "Two years in. It's still hard. It will stay hard. What are you doing?",
    sub: "The final question. This is the one that matters.",
    options: [
      {
        main: "Building a life inside the language — shows, books, embarrassing myself.",
        hint: "Immersion is the only way I know.",
        scores: { ar: 1, es: 1, pt: 1, ja: 1, zh: 1, fr: 1, ko: 1 }
      },
      {
        main: "Finding a language partner. I need real humans to grow.",
        hint: "Relationship is my learning method.",
        scores: { ar: 2, es: 2, pt: 2 }
      },
      {
        main: "Setting a goal — a trip, an exam, something to reach toward.",
        hint: "Targets keep me accountable.",
        scores: { zh: 2, fr: 1, ja: 1 }
      },
      {
        main: "Still here. Still going. That's all I know how to do.",
        hint: "Consistency is my superpower.",
        scores: { ja: 2, ar: 2, ko: 1, zh: 1 }
      }
    ]
  }
];

// ── LANGUAGE DATA ───────────────────────────────────────────
const languages = {
  ar: {
    key: 'ar',
    name: 'Arabic',
    symbol: 'ع',
    accent: '#5b9bd5',
    glow: 'rgba(91,155,213,0.1)',
    tagline: 'The Language of Soul & Connection',
    intro: `You feel the world before you think it. Arabic chose you because you're drawn to people, to depth, to the kind of meaning that lives in <em>how</em> something is said — not just what is said. Arabic is a language of the heart. And so are you.`,
    why: `Arabic rewards people who are alive to human connection, who find energy in other humans, who want a language that opens a door to over 400 million people across 22 countries — and centuries of poetry, faith, philosophy, and civilization. The root system of Arabic (three-letter roots that build entire families of meaning) will delight your logical mind. The script, flowing right to left, will feel like you're learning to read the world from a different direction. Because you will be.`,
    traits: [
      { icon: '🔥', name: 'Relational Energy', desc: 'You grow through people. Arabic will give you a whole world of them.' },
      { icon: '🗣️', name: 'Verbal Processor', desc: "You think out loud. Arabic is built on oral tradition — that's your home." },
      { icon: '💪', name: 'Stubborn Strength', desc: "You don't quit when it gets personal. Arabic respects that deeply." },
      { icon: '🌍', name: 'Big Why', desc: "You're motivated by purpose. Arabic carries centuries of it." }
    ],
    life: [
      { emoji: '🎵', text: '<strong>Your commute changes</strong> — Arabic music becomes the soundtrack. You\'ll hear a word you know and feel like you discovered electricity.' },
      { emoji: '💬', text: '<strong>You find a language partner</strong> within months. That relationship becomes one of the most unexpected gifts of your life.' },
      { emoji: '📖', text: '<strong>The script becomes beautiful</strong> to you. What once looked impossible becomes something you see in your dreams.' },
      { emoji: '✈️', text: '<strong>The day you speak to someone</strong> in a souk in Marrakech or a café in Cairo, and they light up — that\'s the moment. That\'s why.' }
    ],
    resources: [
      { icon: '📱', name: 'Duolingo Arabic', desc: 'Best free daily habit-builder for beginners', url: 'https://www.duolingo.com/course/ar/en/Learn-Arabic' },
      { icon: '🎧', name: 'ArabicPod101', desc: 'Audio-first learning — perfect for your style', url: 'https://www.arabicpod101.com' },
      { icon: '📺', name: 'Al-Jazeera Arabic', desc: 'Real media when you\'re ready to level up', url: 'https://arabic.aljazeera.net' },
      { icon: '👥', name: 'italki', desc: 'Find a native-speaker tutor or language partner', url: 'https://www.italki.com/teachers/arabic' }
    ],
    twist: `Here's what no one tells you: Arabic will change how you listen. It has over twelve words for love — each meaning something different. Its root system is so logical and beautiful it feels almost architectural. Learning it doesn't just connect you to a culture. It teaches you that most of the world experiences reality in ways your first language never gave you access to. You'll finish sentences and feel like you just unlocked a new color. The person who doesn't give up? They get to see in more colors than everyone else.`
  },

  zh: {
    key: 'zh',
    name: 'Mandarin',
    symbol: '字',
    accent: '#e07a50',
    glow: 'rgba(224,122,80,0.1)',
    tagline: 'The Language of Precision & Pattern',
    intro: `You process the world quietly and deeply. Mandarin didn't choose you randomly — it chose you because you think in systems, find beauty in structure, and have the kind of patience that looks like stillness but is actually iron underneath.`,
    why: `Mandarin rewards exactly the kind of person you are: someone who doesn't need constant external validation to keep going, who can sit with discomfort long enough for it to become clarity. The tones will train your ear in ways you don't expect. The characters will train your eye. The grammar — stripped of conjugations and tenses — will reward your logical mind. And the culture: the food philosophy, the ancient-modern collision, the sheer scale of what speaking Mandarin unlocks — will feed something in you that you probably couldn't name yet.`,
    traits: [
      { icon: '🧠', name: 'Pattern Mind', desc: 'You see systems where others see chaos. Characters are just elegant patterns.' },
      { icon: '🌿', name: 'Quiet Persistence', desc: "You don't quit loudly. You just keep going. Mandarin is built for this." },
      { icon: '🎯', name: 'Goal-Oriented', desc: 'Tiny progress is your fuel. Mandarin delivers it in measurable increments.' },
      { icon: '🪨', name: 'Inner Compass', desc: "You don't need the crowd's validation. You need the reason. You have one." }
    ],
    life: [
      { emoji: '☕', text: '<strong>Your mornings shift</strong> — 15 minutes of tone drills before the world wakes up. It starts feeling like meditation.' },
      { emoji: '📱', text: '<strong>Your phone changes</strong>. Notes fill with new characters. A Mandarin keyboard appears. Small shifts with permanent effects.' },
      { emoji: '🍜', text: '<strong>Every meal becomes a lesson</strong>. You\'ll order in Mandarin before year one ends — and it will feel like flying.' },
      { emoji: '✈️', text: '<strong>The moment you land in China</strong> and read something on a sign — that repays every frustrated late night.' }
    ],
    resources: [
      { icon: '📱', name: 'HelloChinese', desc: 'Best structured beginner app for Mandarin', url: 'https://www.hellochinese.cc' },
      { icon: '✍️', name: 'Skritter', desc: 'The best way to learn to write characters', url: 'https://www.skritter.com' },
      { icon: '🃏', name: 'Anki + HSK Decks', desc: 'Spaced repetition for vocabulary — essential', url: 'https://apps.ankiweb.net' },
      { icon: '👥', name: 'iTalki', desc: 'Native-speaker tutors for real conversation practice', url: 'https://www.italki.com/teachers/chinese' }
    ],
    twist: `Here's what Mandarin will do to you that you didn't sign up for: it will make you better at everything else. The discipline it builds — the patience with ambiguity, the comfort with slow progress, the ability to hold confusion without panic — bleeds into your work, your relationships, your sense of self. You won't just learn a language. You'll become someone who finishes hard things. And that person? They were already inside you. Mandarin is just the right challenge to call them out.`
  },

  ja: {
    key: 'ja',
    name: 'Japanese',
    symbol: 'あ',
    accent: '#c4607a',
    glow: 'rgba(196,96,122,0.1)',
    tagline: 'The Language of Depth & Beauty',
    intro: `You experience the world with a sensitivity that most people don't notice. Japanese chose you because you process deeply, value quiet, find beauty in precision, and understand that sometimes the most important things are left unsaid — and that silence is its own kind of language.`,
    why: `Japanese is uniquely built for people who think in layers. The three writing systems (hiragana, katakana, and kanji) sound daunting — and they are — but they reward visual and pattern-oriented minds. More than that, Japanese culture has built an entire philosophy around concepts like <em>wabi-sabi</em> (finding beauty in imperfection), <em>ma</em> (the beauty of negative space), and <em>ikigai</em> (a reason for being). These aren't just vocabulary words. They're ways of seeing that will permanently expand how you experience your own life.`,
    traits: [
      { icon: '🌸', name: 'Deep Processor', desc: 'You go below the surface instinctively. Japanese rewards that.' },
      { icon: '🎋', name: 'Aesthetic Sensitivity', desc: "You notice beauty where others walk past it. Japan was built on this." },
      { icon: '🧘', name: 'Quiet Resilience', desc: "You don't need noise to feel alive. The silence between things is where you live." },
      { icon: '🎯', name: 'Patient Mastery', desc: "You believe in doing things properly. Japanese has no shortcuts — and that suits you." }
    ],
    life: [
      { emoji: '🎌', text: '<strong>You start watching anime or J-dramas</strong> without subtitles — and one day you catch a phrase. That first catch is everything.' },
      { emoji: '✍️', text: '<strong>You learn to write hiragana</strong> by hand. The physical act of writing it starts feeling like calligraphy, not homework.' },
      { emoji: '🍵', text: '<strong>You discover a philosophy</strong> hidden inside the language. <em>Mono no aware</em> — the bittersweet beauty of passing things. You already felt it. Now you have a word.' },
      { emoji: '✈️', text: '<strong>You walk through Kyoto</strong> and understand a sign, overhear a conversation, exchange a few words. The whole city shifts in meaning.' }
    ],
    resources: [
      { icon: '📚', name: 'Genki Textbook', desc: 'The gold standard for structured Japanese learning', url: 'https://genki.japantimes.co.jp' },
      { icon: '📱', name: 'WaniKani', desc: 'Best system for learning kanji — gamified and brilliant', url: 'https://www.wanikani.com' },
      { icon: '🎬', name: 'Animelon', desc: 'Watch anime with Japanese and English subtitles', url: 'https://animelon.com' },
      { icon: '👥', name: 'iTalki', desc: 'Japanese tutors for speaking practice', url: 'https://www.italki.com/teachers/japanese' }
    ],
    twist: `Here's the secret about Japanese: it will teach you a kind of presence that Western languages don't encode. Japanese has grammatical structures that force you to consider your relationship to the listener before you even form a sentence. It has concepts — <em>ma</em>, <em>wabi-sabi</em>, <em>mono no aware</em> — that have no English equivalent because English never needed to name those things. You've probably felt all of them your whole life. Japanese will finally give you the words. And once you have words for feelings, you own them differently.`
  },

  es: {
    key: 'es',
    name: 'Spanish',
    symbol: 'Ñ',
    accent: '#e8b84b',
    glow: 'rgba(232,184,75,0.1)',
    tagline: 'The Language of Joy & Expression',
    intro: `You are someone who comes alive around people — who brings energy into rooms, who expresses warmly and freely, who finds that life is genuinely better when it's shared. Spanish chose you because it is — above all other languages — built for exactly this. For presence. For expression. For joy.`,
    why: `Spanish is the second most-spoken native language on earth, spread across 20+ countries each with their own flavor, music, food, and personality. For someone like you, that's not a complexity — it's a gift. Every region offers a new relationship, a new accent, a new set of people to connect with. And the language itself rewards your natural expressiveness: Spanish is warm, rhythmic, and forgiving. It will feel familiar faster than almost any other language. And that early momentum — that feeling of actually communicating — will keep you going through the harder parts.`,
    traits: [
      { icon: '☀️', name: 'Social Energy', desc: "You light up around people. Spanish-speaking cultures are built on this." },
      { icon: '💃', name: 'Expressive Nature', desc: "You feel freely and show it. Spanish has the vocabulary to match." },
      { icon: '🌎', name: 'Global Reach', desc: "You'll unlock 500 million people across 20+ countries. That's your kind of scale." },
      { icon: '⚡', name: 'Fast Momentum', desc: "You're motivated by early wins. Spanish gives them to you faster than most." }
    ],
    life: [
      { emoji: '🎵', text: '<strong>Reggaeton, flamenco, bossa nova</strong> — you\'ll start hearing the words. Then the meaning. Then the poetry inside the rhythm.' },
      { emoji: '🍽️', text: '<strong>Every restaurant becomes practice</strong>. Every Spanish-language film becomes a lesson. Your world quietly doubles in size.' },
      { emoji: '📞', text: '<strong>You call someone</strong> — a friend, a colleague, a stranger — and hold a full conversation in Spanish. It happens faster than you thought.' },
      { emoji: '✈️', text: '<strong>You travel somewhere</strong> in Latin America or Spain and realize you\'re not a tourist anymore. You\'re a person inside the culture.' }
    ],
    resources: [
      { icon: '📱', name: 'Duolingo Spanish', desc: 'Best daily habit for beginners — fun and effective', url: 'https://www.duolingo.com/course/es/en/Learn-Spanish' },
      { icon: '🎧', name: 'SpanishPod101', desc: 'Audio-first learning at every level', url: 'https://www.spanishpod101.com' },
      { icon: '📺', name: 'Language Transfer', desc: 'Free 40-hour audio course — surprisingly brilliant', url: 'https://www.languagetransfer.org/free-courses-1#complete-spanish' },
      { icon: '👥', name: 'iTalki', desc: 'Native speakers to practice real conversation with', url: 'https://www.italki.com/teachers/spanish' }
    ],
    twist: `Here's what Spanish does that surprises everyone: it gives you back yourself, but louder. Because Spanish cultures value directness, warmth, presence, and full emotional expression — the things you might have been told to tone down in other contexts — you'll find that speaking Spanish feels like permission. Permission to be fully who you already are. And once you feel that for the first time in another language, you'll chase that feeling all the way to fluency.`
  },

  fr: {
    key: 'fr',
    name: 'French',
    symbol: 'é',
    accent: '#7b8fd4',
    glow: 'rgba(123,143,212,0.1)',
    tagline: 'The Language of Thought & Refinement',
    intro: `You connect most deeply through ideas. You notice aesthetic details others walk past. You have a relationship with quality — in what you consume, in how you think, in how you want to move through the world. French chose you because it is, fundamentally, a language built for people who believe that <em>how</em> something is expressed is as important as what is being said.`,
    why: `French is the language of philosophy, film, fashion, diplomacy, and cuisine at the highest level. But more than its prestige — which is real — it's a language that rewards a particular kind of mind: one that appreciates precision, that finds beauty in the well-chosen word, that wants depth in conversation. French has the largest number of words dedicated to emotional and intellectual nuance of almost any language. If you've ever felt that English doesn't quite have the word for what you're feeling — French often does.`,
    traits: [
      { icon: '🧠', name: 'Intellectual Depth', desc: "You connect through ideas first. French culture is built on this." },
      { icon: '🎨', name: 'Aesthetic Eye', desc: "You notice beauty others miss. French rewards this instinct constantly." },
      { icon: '📚', name: 'Love of Nuance', desc: "You want the precise word. French has more precise words than almost anywhere." },
      { icon: '🗼', name: 'Refined Ambition', desc: "You want to grow into something. French is a language of becoming." }
    ],
    life: [
      { emoji: '🎬', text: '<strong>French cinema opens up</strong>. Godard, Truffaut, the nouvelle vague — you start watching without subtitles and feeling the rhythm of the thought.' },
      { emoji: '📚', text: '<strong>You read something in French</strong> — a sentence, then a paragraph, then a page — and realize language itself just became richer.' },
      { emoji: '☕', text: '<strong>Your coffee order changes</strong> in a small way. So does how you describe your day. The French habit of precision sneaks into everything.' },
      { emoji: '✈️', text: '<strong>You walk into a Parisian café</strong>, order in French, have a brief exchange — and the person doesn\'t switch to English. That\'s the moment.' }
    ],
    resources: [
      { icon: '📱', name: 'Duolingo French', desc: 'Best consistent daily practice for beginners', url: 'https://www.duolingo.com/course/fr/en/Learn-French' },
      { icon: '📺', name: 'TV5Monde', desc: 'Real French television with learning tools', url: 'https://apprendre.tv5monde.com' },
      { icon: '🎧', name: 'Coffee Break French', desc: 'Conversational, warm, surprisingly deep podcast', url: 'https://coffeebreaklanguages.com/coffeebreakfrench' },
      { icon: '👥', name: 'iTalki', desc: 'French tutors for speaking practice and conversation', url: 'https://www.italki.com/teachers/french' }
    ],
    twist: `Here's what French quietly does to you: it teaches you that precision is a form of respect. When French speakers search for exactly the right word — and they do, genuinely, in casual conversation — they're saying: this thought matters enough to be said correctly. Your ideas deserve the right container. Learning French will make you slower to speak and faster to mean it. And in a world full of noise, that kind of careful expression becomes a superpower.`
  },

  pt: {
    key: 'pt',
    name: 'Portuguese',
    symbol: 'ç',
    accent: '#5fbf8a',
    glow: 'rgba(95,191,138,0.1)',
    tagline: 'The Language of Warmth & Feeling',
    intro: `You have a particular relationship with emotion — not just feeling things, but sitting with them, letting them last, finding meaning inside the texture of experience. Portuguese chose you because it is the only language with a word — <em>saudade</em> — for the bittersweet longing you've probably felt your whole life without ever having a name for it.`,
    why: `Portuguese is spoken by over 250 million people across Brazil, Portugal, Angola, Mozambique, Cape Verde — some of the most musically and culturally rich countries on earth. Brazilian Portuguese in particular carries a warmth and rhythm that matches your natural openness. European Portuguese carries an older, more melancholic depth. Both reward people who are emotionally present, who connect through feeling, who don't rush past the texture of a moment. And unlike many "hard" languages, Portuguese becomes surprisingly accessible once you learn to trust its rhythm.`,
    traits: [
      { icon: '🌊', name: 'Emotional Depth', desc: "You feel things fully and let them last. Portuguese was built for this." },
      { icon: '🎶', name: 'Rhythmic Sensitivity', desc: "You're drawn to music and sound. Portuguese is one of the most musical languages alive." },
      { icon: '🌱', name: 'Open Warmth', desc: "You welcome people easily. Brazilian Portuguese culture will feel like home." },
      { icon: '💫', name: 'Poetic Heart', desc: "You look for meaning in the texture of things. Portuguese gives language to what others can't name." }
    ],
    life: [
      { emoji: '🎵', text: '<strong>Bossa nova makes sense</strong> differently. You hear the words inside the music and realize you\'ve been feeling Portuguese your whole life.' },
      { emoji: '📖', text: '<strong>You find the word saudade</strong> — and realize you\'ve felt it hundreds of times without ever having a name for it. That\'s what Portuguese does.' },
      { emoji: '💬', text: '<strong>Your first full conversation</strong> in Portuguese will feel warmer than you expected. The language wraps around connection like it was designed to.' },
      { emoji: '✈️', text: '<strong>Whether it\'s Lisbon or São Paulo</strong>, the moment you speak and someone\'s face opens up — you\'ll understand why you chose this.' }
    ],
    resources: [
      { icon: '📱', name: 'Duolingo Portuguese', desc: 'Best daily habit app for Brazilian Portuguese', url: 'https://www.duolingo.com/course/pt/en/Learn-Portuguese' },
      { icon: '🎧', name: 'PortuguesePod101', desc: 'Audio-first learning — great for your listening style', url: 'https://www.portuguesepod101.com' },
      { icon: '📺', name: 'Easy Portuguese', desc: 'Street interviews with subtitles in both languages', url: 'https://www.youtube.com/@EasyPortuguese' },
      { icon: '👥', name: 'iTalki', desc: 'Native Brazilian and European Portuguese tutors', url: 'https://www.italki.com/teachers/portuguese' }
    ],
    twist: `Here's the thing about Portuguese that nobody warns you: it will give you language for the feelings you've always had but couldn't say out loud. <em>Saudade</em>. <em>Desenrascanço</em> (the art of improvising brilliantly when everything falls apart). <em>Cafuné</em> (running your fingers through someone's hair with tenderness). These aren't just vocabulary. They're proof that a language can see you. And when a language sees you — really sees you — you don't quit. You go deeper. And deeper is exactly where fluency lives.`
  },

  ko: {
    key: 'ko',
    name: 'Korean',
    symbol: '한',
    accent: '#a06fb4',
    glow: 'rgba(160,111,180,0.1)',
    tagline: 'The Language of Logic & Longing',
    intro: `You hold contradictions well. You can be deeply systematic and deeply emotional in the same breath, and you don't experience that as a contradiction. Korean chose you because it's a language built on exactly that duality — a writing system designed to be perfectly learnable, layered over a culture that has built words for feelings most languages don't admit exist.`,
    why: `Korean is one of the most thoughtfully designed languages on earth. Hangul, the writing system, was invented in 1443 specifically to be learnable in a day — and that's not exaggeration. The grammar is patterned, the sound system consistent, the verb conjugations follow a logic you can map. But Korean culture is also where you find <em>jeong</em> (an attachment so deep it transcends categories), <em>han</em> (a long, unresolved collective longing), and <em>nunchi</em> (the social skill of reading what isn't said). For someone with a patterned mind and emotional depth, Korean fits like nothing else.`,
    traits: [
      { icon: '🔍', name: 'Systematic Mind', desc: 'You like systems that work. Hangul is the most well-designed writing system you\'ll ever meet.' },
      { icon: '🌗', name: 'Emotional Range', desc: 'You feel the small and the deep. Korean has vocabulary for both.' },
      { icon: '🎭', name: 'Social Awareness', desc: 'You read rooms instinctively. Korean grammar literally encodes that skill.' },
      { icon: '⚡', name: 'Cultural Curiosity', desc: 'You\'re drawn to where the cultural energy is. Korean has been at the center of it for years.' }
    ],
    life: [
      { emoji: '📺', text: '<strong>K-dramas open up</strong>. First you catch a phrase. Then a feeling. Then a whole scene. The emotional vocabulary you didn\'t have starts arriving.' },
      { emoji: '✏️', text: '<strong>You learn Hangul in a weekend</strong> — and it clicks. After that, every Korean sign and lyric becomes a tiny win.' },
      { emoji: '🎵', text: '<strong>Music changes</strong>. K-pop lyrics start to make sense. Older songs, indie, hip-hop, ballads — you find your way into a whole musical world.' },
      { emoji: '✈️', text: '<strong>Seoul, when you go</strong>, will hit different. You\'ll order food, ask directions, exchange a small joke — and that\'s the moment everything was for.' }
    ],
    resources: [
      { icon: '📱', name: 'TalkToMeInKorean', desc: 'The gold standard for self-study Korean — free and brilliantly structured', url: 'https://talktomeinkorean.com' },
      { icon: '📖', name: 'HowToStudyKorean.com', desc: 'Free in-depth grammar lessons — perfect for systematic minds', url: 'https://www.howtostudykorean.com' },
      { icon: '📺', name: 'Viki & Netflix K-dramas', desc: 'Watch with Korean and English subs to build your ear', url: 'https://www.viki.com' },
      { icon: '🎥', name: 'iTalki', desc: 'Native Korean tutors for real conversation practice', url: 'https://www.italki.com/teachers/korean' }
    ],
    twist: `Here's the secret about Korean: it will teach you how to listen to what isn't being said. Korean speakers communicate huge amounts through context, tone, and what's deliberately left out — a skill called <em>nunchi</em> that has no English equivalent. Once you learn it, you start noticing it everywhere. You'll catch subtext your peers walk past. You'll know when "I'm fine" means the opposite. Korean doesn't just give you a language. It tunes your attention.`
  }
};

// ── STATE ───────────────────────────────────────────────────
let currentQ = 0;
let scores = { ar: 0, zh: 0, ja: 0, ko: 0, es: 0, fr: 0, pt: 0 };
// breadth = how many questions contributed to each language's score.
// Used as a tiebreaker so a language that resonated across many questions
// beats one that only spiked on a single answer.
let breadth = { ar: 0, zh: 0, ja: 0, ko: 0, es: 0, fr: 0, pt: 0 };
let resultLang = null;

// ── INIT ────────────────────────────────────────────────────
document.getElementById('startBtn').addEventListener('click', startQuiz);

// If the URL carries a shared result (?result=ja), skip straight to that result.
(function loadFromUrl() {
  const langKey = new URLSearchParams(window.location.search).get('result');
  if (langKey && languages[langKey]) {
    resultLang = languages[langKey];
    document.getElementById('landing').style.display = 'none';
    document.getElementById('about').style.display = 'none';
    showResult();
  }
})();

function startQuiz() {
  document.getElementById('landing').style.display = 'none';
  document.getElementById('about').style.display = 'none';
  const qs = document.getElementById('quiz-section');
  qs.style.display = 'flex';
  renderQuestion();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ── RENDER QUESTION ─────────────────────────────────────────
function renderQuestion() {
  const pct = (currentQ / questions.length) * 100;
  document.getElementById('progressBar').style.setProperty('--progress', pct + '%');
  document.getElementById('progressLabel').textContent = `${currentQ + 1} / ${questions.length}`;

  const q = questions[currentQ];
  const letters = ['A', 'B', 'C', 'D', 'E', 'F'];

  const optionsHtml = q.options.map((opt, i) => `
    <button type="button" class="opt" data-index="${i}" onclick="selectOption(${i})">
      <span class="opt-letter">${letters[i]}</span>
      <span class="opt-body">
        <span class="opt-main">${opt.main}</span>
        ${opt.hint ? `<span class="opt-hint">${opt.hint}</span>` : ''}
      </span>
    </button>
  `).join('');

  document.getElementById('questionContainer').innerHTML = `
    <div class="q-card">
      <div class="q-num">Question ${currentQ + 1} of ${questions.length}</div>
      <div class="q-text">${q.text}</div>
      ${q.sub ? `<div class="q-sub">${q.sub}</div>` : ''}
      <div class="options">${optionsHtml}</div>
    </div>
  `;
}

// ── SELECT OPTION ───────────────────────────────────────────
function selectOption(index) {
  // Visual feedback
  document.querySelectorAll('.opt').forEach(el => el.classList.remove('chosen'));
  document.querySelector(`.opt[data-index="${index}"]`).classList.add('chosen');

  // Add scores and track breadth (how many questions touched each language)
  const chosen = questions[currentQ].options[index];
  Object.entries(chosen.scores).forEach(([lang, pts]) => {
    scores[lang] += pts;
    breadth[lang] += 1;
  });

  setTimeout(() => {
    currentQ++;
    if (currentQ >= questions.length) {
      showResult();
    } else {
      renderQuestion();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, 380);
}

// ── SHOW RESULT ─────────────────────────────────────────────
function showResult() {
  // Find winner — sort by score, break ties by breadth (more questions
  // matched > a single big spike), then by alphabetical for full determinism.
  if (!resultLang) {
    const winner = Object.entries(scores).sort((a, b) => {
      const [la, sa] = a, [lb, sb] = b;
      return sb - sa || breadth[lb] - breadth[la] || la.localeCompare(lb);
    })[0][0];
    resultLang = languages[winner];
  }

  document.getElementById('quiz-section').style.display = 'none';
  const rs = document.getElementById('result-section');
  rs.style.display = 'block';
  rs.style.setProperty('--lang-glow', resultLang.glow);

  const resourcesHtml = resultLang.resources.map(r => `
    <a class="res-card" href="${r.url}" target="_blank" rel="noopener">
      <div class="res-card-icon">${r.icon}</div>
      <div class="res-card-name">${r.name}</div>
      <div class="res-card-desc">${r.desc}</div>
    </a>
  `).join('');

  const traitsHtml = resultLang.traits.map(t => `
    <div class="trait-card">
      <div class="trait-icon">${t.icon}</div>
      <div class="trait-name">${t.name}</div>
      <div class="trait-desc">${t.desc}</div>
    </div>
  `).join('');

  const lifeHtml = resultLang.life.map(l => `
    <div class="life-row">
      <div class="life-emoji">${l.emoji}</div>
      <div class="life-txt">${l.text}</div>
    </div>
  `).join('');

  document.getElementById('resultInner').innerHTML = `
    <div class="res-hero">
      <span class="res-symbol" style="color:${resultLang.accent}">${resultLang.symbol}</span>
      <div class="res-lang" style="color:${resultLang.accent}">${resultLang.name}</div>
      <div class="res-tagline">${resultLang.tagline}</div>
    </div>

    <div class="res-block">
      <div class="res-block-label">Who You Are</div>
      <p>${resultLang.intro}</p>
    </div>

    <div class="res-block">
      <div class="res-block-label">Why This Language Fits You</div>
      <p>${resultLang.why}</p>
    </div>

    <div class="res-block">
      <div class="res-block-label">Your Strengths That Will Carry You</div>
      <div class="traits-grid">${traitsHtml}</div>
    </div>

    <div class="res-block">
      <div class="res-block-label">What Your Life Actually Looks Like</div>
      <div class="life-list">${lifeHtml}</div>
    </div>

    <div class="res-block">
      <div class="res-block-label">Where to Start — Real Resources</div>
      <div class="resources-grid">${resourcesHtml}</div>
    </div>

    <div class="twist-box">
      <p>${resultLang.twist}</p>
    </div>

    <div class="result-actions">
      <button class="btn-share" onclick="shareResult()">Share My Result ↗</button>
      <button class="btn-secondary" onclick="retakeQuiz()">Retake the Quiz</button>
    </div>
  `;

  // Apply accent color as CSS var for life-txt strong
  document.getElementById('result-section').style.setProperty('--lang-accent', resultLang.accent);

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ── SHARE ───────────────────────────────────────────────────
function shareResult() {
  // Encode the result in the URL so recipients land on this language directly,
  // not on the home page.
  const url = `${window.location.origin}${window.location.pathname}?result=${resultLang.key}`;
  const text = `I took the Language Destiny quiz and got: ${resultLang.name} — ${resultLang.tagline}. Find yours →`;

  if (navigator.share) {
    navigator.share({ title: 'Language Destiny', text, url });
  } else {
    navigator.clipboard.writeText(`${text} ${url}`).then(() => {
      showToast('✓ Copied to clipboard');
    }).catch(() => {
      showToast('Share: ' + url);
    });
  }
}

function showToast(msg) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// ── RETAKE ──────────────────────────────────────────────────
function retakeQuiz() {
  currentQ = 0;
  scores = { ar: 0, zh: 0, ja: 0, ko: 0, es: 0, fr: 0, pt: 0 };
  breadth = { ar: 0, zh: 0, ja: 0, ko: 0, es: 0, fr: 0, pt: 0 };
  resultLang = null;

  // If the URL was carrying a shared result, clean it so a fresh quiz
  // doesn't get re-hijacked back to that result on reload.
  if (window.location.search) {
    history.replaceState(null, '', window.location.pathname);
  }

  document.getElementById('result-section').style.display = 'none';
  const qs = document.getElementById('quiz-section');
  qs.style.display = 'flex';
  renderQuestion();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
