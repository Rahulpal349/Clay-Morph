import type { ToolDefinition } from "@/config/tools.config";

export const FUN_PICKERS_CREATIVE_TOOLS: ToolDefinition[] = [
  // PICKERS & DECISION MAKERS (8)
  {
    slug: "spin-the-wheel",
    name: "Spin the Wheel",
    shortDescription: "Interactive smooth-eased SVG prize wheel with custom options & winner pop",
    description:
      "Add your own custom choices, presets, or party prompts, then spin the colorful SVG wheel with realistic cubic-bezier deceleration and an animated winner reveal.",
    category: "pickers",
    icon: "🎡",
    color: "orange",
    popular: true,
    keywords: ["spin the wheel", "wheel spinner", "random wheel", "decision wheel"],
    component: () => import("@/components/tools/SpinTheWheel"),
    howItWorks: [
      "Builds dynamic SVG slices in vivid clay-pastel hues from one option per line.",
      "Spins multiple smooth revolutions with eased deceleration directly aligned under the top pointer.",
      "Includes optional 'Remove winner after spin' toggle for raffle or giveaway rounds.",
    ],
    faqs: [
      {
        question: "Does the pointer match the exact highlighted winner?",
        answer: "Yes — the final wheel rotation angle maps deterministically to the slice directly under the top pointer.",
      },
      {
        question: "Can I eliminate winners between spins?",
        answer: "Enable 'Remove winner after spin' for multi-round raffles or turn-taking.",
      },
      {
        question: "What presets are built in?",
        answer: "Includes quick-load presets for Dinner Ideas, Party Games, Team Chores, and Yes/No/Maybe.",
      },
    ],
    relatedSlugs: ["random-name-picker", "what-to-eat", "truth-or-dare"],
  },
  {
    slug: "truth-or-dare",
    name: "Truth or Dare Generator",
    shortDescription: "Draw animated flip cards across Classic, Clean/Family & Party decks",
    description:
      "Tap Truth, Dare, or Surprise Me to draw curated prompt cards with clean family-friendly, icebreaker, or bold party modes without immediate repeats.",
    category: "pickers",
    icon: "🎭",
    color: "orange",
    keywords: ["truth or dare", "party game", "icebreaker generator", "clean truth or dare"],
    component: () => import("@/components/tools/TruthOrDare"),
    howItWorks: [
      "Pick Safe/Family, Classic Friends, or Spicy Party decks before drawing.",
      "Cycles smartly through shuffled prompts so consecutive repeats don't happen.",
      "Flips each drawn prompt card with crisp category badge and Copy button.",
    ],
    faqs: [
      {
        question: "Is there a kid/family-safe mode?",
        answer: "Yes — 'Clean / Family' contains lighthearted, wholesome prompts safe for classrooms and family nights.",
      },
      {
        question: "Can I track how many rounds we've played?",
        answer: "A live card counter shows Truths and Dares drawn during the current session.",
      },
      {
        question: "Can I mix Truths and Dares randomly?",
        answer: "Tap 'Surprise Card' to randomly draw either a Truth or a Dare.",
      },
    ],
    relatedSlugs: ["would-you-rather", "spin-the-wheel", "roast-generator"],
  },
  {
    slug: "would-you-rather",
    name: "Would You Rather",
    shortDescription: "Tap A vs B dilemma cards to reveal playful community vote splits",
    description:
      "Face hilarious, thoughtful, or mind-bending two-option dilemmas — tap either choice to animate percentage split bars and jump smoothly to the next card.",
    category: "pickers",
    icon: "⚖️",
    color: "orange",
    keywords: ["would you rather", "dilemma game", "this or that", "icebreaker questions"],
    component: () => import("@/components/tools/WouldYouRather"),
    howItWorks: [
      "Presents Option A and Option B cards across Funny, Deep, Tech, and Lifestyle categories.",
      "Picking an option triggers animated horizontal comparison bars showing simulated crowd splits.",
      "Swipe or click Next Dilemma anytime with a Copy Debate Prompt shortcut.",
    ],
    faqs: [
      {
        question: "Great for Discord calls, road trips, or team standups?",
        answer: "Yes — click Copy Prompt to paste any A/B question straight into Slack, Discord, or group chat.",
      },
      {
        question: "Are the split percentages real votes?",
        answer: "Each prompt ships with curated plausible split ratios adjusted lightly for your choice so it works 100% offline.",
      },
      {
        question: "Can I filter by clean or funny prompts?",
        answer: "Filter tabs let you focus on All, Funny, Everyday, or Sci-Fi/Deep questions.",
      },
    ],
    relatedSlugs: ["truth-or-dare", "spin-the-wheel", "what-to-eat"],
  },
  {
    slug: "what-to-eat",
    name: "What Should I Eat Today?",
    shortDescription: "Filter cuisine, budget & dietary mood to spin up dinner decisions",
    description:
      "Beat dinner indecision fast — filter by meal type (Quick, Comfort, Healthy, Sweet), dietary preference, or cuisine style, and roll an animated meal card.",
    category: "pickers",
    icon: "🍜",
    color: "orange",
    keywords: ["what should i eat", "dinner picker", "random food generator", "meal decider"],
    component: () => import("@/components/tools/WhatToEat"),
    howItWorks: [
      "Filter curated meals by Mood (Comfort, Fresh/Healthy, Quick 15-min, Street Food) and Vegetarian/Vegan toggle.",
      "Clicks spin-roll through multiple delicious previews before landing cleanly on your pick.",
      "Displays flavor notes, prep/order tip, and quick Spin Again button.",
    ],
    faqs: [
      {
        question: "Does it have vegetarian and vegan options?",
        answer: "Yes — enable the Veg/Plant-Based filter to limit picks exclusively to meatless dishes.",
      },
      {
        question: "Can I still spin all cuisines without filters?",
        answer: "Keep Mood on 'Anything' to roll across tacos, ramen, biryani, salads, pasta, bowls, and more.",
      },
      {
        question: "Want to pick between exact local restaurants?",
        answer: "Plug your favorite restaurant names into Spin the Wheel for a custom local tiebreaker!",
      },
    ],
    relatedSlugs: ["spin-the-wheel", "cooking-measurement-converter", "random-movie-picker"],
  },
  {
    slug: "team-splitter",
    name: "Team Splitter",
    shortDescription: "Fair Fisher-Yates shuffle to divide people into balanced teams",
    description:
      "Paste any player roster, pick number of teams or target team size, and shuffle everyone into color-coded balanced squad cards with an animated reveal.",
    category: "pickers",
    icon: "👥",
    color: "orange",
    keywords: ["team splitter", "random team generator", "group maker", "squad shuffler"],
    component: () => import("@/components/tools/TeamSplitter"),
    howItWorks: [
      "Uses unbiased Fisher-Yates shuffling on cleaned unique names.",
      "Balances uneven headcounts smoothly (differences never exceed 1 player per team).",
      "Exports clean Discord/Slack/WhatsApp-ready formatted team lists in one click.",
    ],
    faqs: [
      {
        question: "Does it work with comma-separated or line-by-line names?",
        answer: "Yes — paste one name per line or separated by commas and empty rows are automatically ignored.",
      },
      {
        question: "What if total players don't divide evenly?",
        answer: "Extra players distribute round-robin so Team 1, Team 2, etc. stay within 1 person of each other.",
      },
      {
        question: "Can I also pick a team captain automatically?",
        answer: "Enable the 'Highlight Captain' toggle to crown the first drafted member on every team.",
      },
    ],
    relatedSlugs: ["random-name-picker", "secret-santa-generator", "spin-the-wheel"],
  },
  {
    slug: "secret-santa-generator",
    name: "Secret Santa Generator",
    shortDescription: "Single-cycle gift pairings with tap-to-peek privacy lock screen",
    description:
      "Create fair Secret Santa assignments where nobody draws themselves or forms awkward 2-person loops — with pass-around tap-to-reveal cards for total secrecy.",
    category: "pickers",
    icon: "🎅",
    color: "orange",
    keywords: ["secret santa", "gift exchange generator", "draw names", "secret santa picker"],
    component: () => import("@/components/tools/SecretSantaGenerator"),
    howItWorks: [
      "Builds a randomized Hamiltonian cycle so every participant gives one gift and receives one gift with zero self-picks.",
      "Allows optional spouse/couple exclusion pairs (e.g. 'Alice, Bob' shouldn't draw each other).",
      "Pass-around privacy mode hides all names until the current gifter taps & closes their own secret slip.",
    ],
    faqs: [
      {
        question: "What is the minimum group size for Secret Santa?",
        answer: "At least 3 unique participants are needed so pairings stay non-trivial.",
      },
      {
        question: "Can two people keep their identities secret on one shared laptop?",
        answer: "Yes — 'Tap to Reveal' opens only one person's recipient card and locks it cleanly when closed.",
      },
      {
        question: "Can I also copy all pairings as organizer?",
        answer: "Switch to Organizer Master List view (hidden behind a reveal button) to copy the full summary.",
      },
    ],
    relatedSlugs: ["team-splitter", "random-name-picker", "festival-countdown"],
  },
  {
    slug: "random-movie-picker",
    name: "Random Movie Picker",
    shortDescription: "Filter by genre & era to draw a curated movie-night poster card",
    description:
      "Stop scrolling streaming menus for 45 minutes! Pick a genre, mood, or decade and draw an acclaimed film recommendation complete with tagline and watch vibe.",
    category: "pickers",
    icon: "🎬",
    color: "orange",
    keywords: ["random movie picker", "what to watch", "movie night", "film recommender"],
    component: () => import("@/components/tools/RandomMoviePicker"),
    howItWorks: [
      "Curates standout films across Action, Comedy, Sci-Fi, Thriller, Animation, and Feel-Good Drama.",
      "Plays a crisp cinema reel deal animation before revealing release year, genre tags, and mini pitch.",
      "Avoids showing duplicate titles during the same movie-night browsing session.",
    ],
    faqs: [
      {
        question: "Can I filter specifically for animated or comedy nights?",
        answer: "Yes — tap any genre chip at the top to lock recommendations to that category.",
      },
      {
        question: "Can I save picks to compare before pressing play?",
        answer: "Recently drawn movies stack neatly below the card so your group can vote easily.",
      },
      {
        question: "Does it spoil movie endings?",
        answer: "No spoilers — every pitch shares only the spoiler-free premise and mood.",
      },
    ],
    relatedSlugs: ["what-to-eat", "spin-the-wheel", "would-you-rather"],
  },
  {
    slug: "baby-name-generator",
    name: "Baby Name Generator",
    shortDescription: "Filter by style, initial letter & gender vibe with heartbeat save list",
    description:
      "Discover classic, modern, nature-inspired, and mythological baby names with origin notes and meanings — save your shortlist right in the browser.",
    category: "pickers",
    icon: "🍼",
    color: "orange",
    keywords: ["baby name generator", "baby names", "name finder", "first name ideas"],
    component: () => import("@/components/tools/BabyNameGenerator"),
    howItWorks: [
      "Filter by Style (Classic, Modern, Nature, Celestial/Myth) and Any/Girl/Boy/Neutral preference.",
      "Optionally restrict to a starting letter A–Z for sibling matching.",
      "Tap the heart icon on any card to build a local shortlist you can copy anytime.",
    ],
    faqs: [
      {
        question: "Are meanings shown for every suggested name?",
        answer: "Yes — every baby name card displays its origin root and concise meaning.",
      },
      {
        question: "Can I test compatibility or score a shortlisted name?",
        answer: "Click straight over to Name Meaning Finder or Rate My Name to test how a name scores!",
      },
      {
        question: "Is my saved shortlist stored privately?",
        answer: "Yes — your favorites persist strictly inside your own browser's local storage.",
      },
    ],
    relatedSlugs: ["name-meaning-finder", "rate-my-name", "nickname-generator"],
  },

  // CREATIVE GENERATORS (13)
  {
    slug: "nickname-generator",
    name: "Nickname Generator",
    shortDescription: "Generate cute, cool, sporty & chaotic nicknames from any first name",
    description:
      "Turn any name into playful affectionate, edgy, gamer-style, or rhythmic nicknames in seconds with vibe filters and one-tap copy.",
    category: "generators",
    icon: "🏷️",
    color: "lilac",
    keywords: ["nickname generator", "cute nicknames", "cool nickname", "pet names"],
    component: () => import("@/components/tools/NicknameGenerator"),
    howItWorks: [
      "Extracts clean syllable roots, initials, and phonetic hooks from your entered name.",
      "Pairs roots with Cute, Cool, Royal, Playful, or Cozy templates tailored to your chosen vibe.",
      "Shuffles a fresh batch of 8 copy-ready variations per click.",
    ],
    faqs: [
      {
        question: "Can I choose between cute vs. edgy nicknames?",
        answer: "Yes — switch styles across All, Cute & Cozy, Cool & Sharp, or Gaming/Heroic.",
      },
      {
        question: "Works well for couples, friends, or pet names?",
        answer: "Definitely — enter any friend's name, pet name, or character name.",
      },
      {
        question: "Can I save or copy a favorite quickly?",
        answer: "Click any generated nickname pill to copy it straight to your clipboard.",
      },
    ],
    relatedSlugs: ["username-generator", "rate-my-name", "fancy-text-generator"],
  },
  {
    slug: "username-generator",
    name: "Username Generator",
    shortDescription: "Craft clean social handles, gamer tags & dev usernames with one-click copy",
    description:
      "Combine a keyword, vibe style (Aesthetic, Gamer, Tech, Minimal), and optional digits or separators to generate crisp available-style handles instantly.",
    category: "generators",
    icon: "👾",
    color: "lilac",
    keywords: ["username generator", "gamer tag generator", "social handle", "aesthetic username"],
    component: () => import("@/components/tools/UsernameGenerator"),
    howItWorks: [
      "Normalizes your seed word cleanly into URL/handle-safe lowercase or CamelCase tokens.",
      "Blends curated prefixes, aesthetic nouns, dot/underscore styles, and clean digit suffixes.",
      "Displays 10 click-to-copy handle ideas with length badges (so they fit X/Instagram/Discord).",
    ],
    faqs: [
      {
        question: "Do generated usernames avoid spaces and illegal handle characters?",
        answer: "Yes — all suggestions use alphanumeric characters plus optional underscores or dots.",
      },
      {
        question: "Can I add my lucky digits automatically?",
        answer: "Toggle 'Include Numbers' on or off depending on whether you want clean word-only handles.",
      },
      {
        question: "Need fancy fonts for your bio too?",
        answer: "Try ClayTools' Fancy Text Generator right alongside your new handle!",
      },
    ],
    relatedSlugs: ["nickname-generator", "fancy-text-generator", "business-name-generator"],
  },
  {
    slug: "fancy-text-generator",
    name: "Fancy Text Generator",
    shortDescription: "Convert text into 12+ copy-paste Unicode fonts (𝓯𝓪𝓷𝓬𝔂, 𝔊𝔬𝔱𝔥𝔦𝔠, Ⓑⓤⓑⓑⓛⓔ)",
    description:
      "Transform plain words into stylish Mathematical Script, Bold Serif, Fraktur Gothic, Circled Bubbles, Small Caps, Vaporwave Fullwidth, and Zalgo styles that copy cleanly to bios and chats.",
    category: "generators",
    icon: "✍️",
    color: "lilac",
    keywords: ["fancy text generator", "unicode fonts", "instagram fonts", "cool text"],
    component: () => import("@/components/tools/FancyTextGenerator"),
    howItWorks: [
      "Maps ASCII A–Z, a–z, and 0–9 characters cleanly to standard Unicode Mathematical Alphanumeric & Enclosed blocks.",
      "Live previews all 12 font transforms as you type with instant Copy buttons.",
      "Includes upside-down, bubble, boxed, monospace, and sparkle-framed variants.",
    ],
    faqs: [
      {
        question: "Why do these fonts paste cleanly into Instagram, X, and WhatsApp?",
        answer: "They aren't custom CSS fonts — they are official Unicode characters supported natively across iOS, Android, Windows, and macOS.",
      },
      {
        question: "Are stylized Unicode fonts good for body text accessibility?",
        answer: "Screen readers pronounce Mathematical Unicode characters separately, so save fancy fonts for bios, display headings, and fun decorations rather than long paragraphs.",
      },
      {
        question: "Can I favorite or copy multiple variants?",
        answer: "Yes — click Copy on any card with instant copied confirmation.",
      },
    ],
    relatedSlugs: ["username-generator", "case-converter", "ascii-art-generator"],
  },
  {
    slug: "emoji-mixer",
    name: "Emoji Mixer",
    shortDescription: "Mash any two emojis together into hilarious custom hybrid creations",
    description:
      "Pick a left emoji and right emoji (or hit Surprise Me!) to watch both ingredients fuse in an animated alchemy pot, yielding playful hybrid captions and mashups.",
    category: "generators",
    icon: "🧪",
    color: "lilac",
    keywords: ["emoji mixer", "emoji kitchen", "emoji fusion", "combine emojis"],
    component: () => import("@/components/tools/EmojiMixer"),
    howItWorks: [
      "Select any two emojis from themed palettes or roll random ingredients.",
      "Animates a bouncing SVG fusion preview blending facial expressions, hats, and ambient aura particles.",
      "Pairs handcrafted classic fusion combos with creative procedural hybrid badges + copyable emoji combo.",
    ],
    faqs: [
      {
        question: "How does the mixed SVG preview work offline?",
        answer: "We render layered crisp SVG hybrid badges combining mood colors, character bases, and orbiting emoji accents smoothly in any browser.",
      },
      {
        question: "Can I copy the text combo to chat?",
        answer: "Yes — copy the styled emoji fusion caption cleanly in one click.",
      },
      {
        question: "Does it support a Surprise Random mix?",
        answer: "Tap 'Randomize Pair' for instant unexpected comedy combinations.",
      },
    ],
    relatedSlugs: ["emoji-translator", "meme-caption-generator", "roast-generator"],
  },
  {
    slug: "random-quote-generator",
    name: "Random Quote Generator",
    shortDescription: "Curated wisdom across Motivation, Philosophy, Creativity, Coding & Humor",
    description:
      "Inspire your day with smoothly transitioning quote cards filtered by category, complete with author attribution, copy button, and local favorites.",
    category: "generators",
    icon: "💬",
    color: "lilac",
    keywords: ["random quote generator", "inspirational quotes", "daily wisdom", "coding quotes"],
    component: () => import("@/components/tools/RandomQuoteGenerator"),
    howItWorks: [
      "Filter by Motivation, Science & Craft, Philosophy, Humor, or All Categories.",
      "Draws cards cleanly without immediate repeats and animates card swaps gently.",
      "Lets you save personal favorite quotes in browser storage.",
    ],
    faqs: [
      {
        question: "Can I copy quote + author together for slides or tweets?",
        answer: "Yes — the Copy Quote button formats '\"Quote\" — Author' automatically.",
      },
      {
        question: "Are quotes stored permanently if I bookmark them?",
        answer: "Saved favorites persist inside your browser's localStorage until cleared.",
      },
      {
        question: "Can I filter out serious quotes when I just want laughs?",
        answer: "Select the Humor tab—or try our dedicated Random Joke Generator!",
      },
    ],
    relatedSlugs: ["random-joke-generator", "fortune-cookie", "gratitude-journal"],
  },
  {
    slug: "random-joke-generator",
    name: "Random Joke Generator",
    shortDescription: "Reveal dad jokes, tech puns & one-liners with a timed punchline flip",
    description:
      "Read the setup first, build comic timing, and tap 'Reveal Punchline' to spring open crisp dad jokes, programming puns, and clean crowd-pleasers.",
    category: "generators",
    icon: "😂",
    color: "lilac",
    keywords: ["random joke generator", "dad jokes", "programming jokes", "clean puns"],
    component: () => import("@/components/tools/RandomJokeGenerator"),
    howItWorks: [
      "Shows setup first with a playful 'Tap for Punchline!' bounce button (or Show Full Joke toggle).",
      "Filter across All, Dad Jokes, Programming/Nerdy, and Short One-Liners.",
      "Tracks laughs/favorites and prevents back-to-back repeats.",
    ],
    faqs: [
      {
        question: "Are all jokes clean and workplace-safe?",
        answer: "Yes — every dad joke, programming pun, and one-liner is curated to be clean and family/team-friendly.",
      },
      {
        question: "Can I disable the punchline hide step?",
        answer: "Yes — toggle 'Instant Punchlines' on if you want setup and answer visible immediately.",
      },
      {
        question: "Great for meeting icebreakers?",
        answer: "Definitely — copy any joke to drop straight into team standup chat.",
      },
    ],
    relatedSlugs: ["roast-generator", "pickup-line-generator", "random-quote-generator"],
  },
  {
    slug: "pickup-line-generator",
    name: "Pickup Line Generator",
    shortDescription: "Sweet, cheesy, nerdy & smooth one-liners with instant cringe/charm meter",
    description:
      "Browse lighthearted, cheesy, tech-nerdy, and poetic pickup lines — each served with a playful Charm vs. Cheese meter and copy shortcut.",
    category: "generators",
    icon: "💘",
    color: "lilac",
    keywords: ["pickup line generator", "cheesy lines", "nerdy pickup lines", "flirty jokes"],
    component: () => import("@/components/tools/PickupLineGenerator"),
    howItWorks: [
      "Switch categories cleanly between Sweet & Smooth, Dad-Level Cheesy, Nerdy/Dev, and Food Puns.",
      "Animates each new line card alongside a playful Cheese vs. Smoothness bar.",
      "Copy any line in one tap.",
    ],
    faqs: [
      {
        question: "Are these lines safe and tasteful?",
        answer: "Yes — every line is cheeky, clever, and strictly PG-13 without anything offensive.",
      },
      {
        question: "Do tech/programmer lines really exist here?",
        answer: "Select the 'Nerdy & Tech' tab for Wi-Fi, CSS, algorithm, and astronomy pickup puns.",
      },
      {
        question: "Can I copy lines without quotes?",
        answer: "Yes — Copy grabs clean plain text ready for messages.",
      },
    ],
    relatedSlugs: ["compatibility-checker", "random-joke-generator", "roast-generator"],
  },
  {
    slug: "roast-generator",
    name: "Roast Generator",
    shortDescription: "Playful lighthearted friend roasts with custom target name & spice meter",
    description:
      "Enter a friend's name (or your own!) and pick Mild Tease, Tech/Gamer Roast, or Friendly Burn to deal humorous comedy-club comebacks that never cross the line.",
    category: "generators",
    icon: "🔥",
    color: "lilac",
    keywords: ["roast generator", "friendly roast", "playful comebacks", "funny roast"],
    component: () => import("@/components/tools/RoastGenerator"),
    howItWorks: [
      "Inserts your optional target name seamlessly into witty comedic templates.",
      "Keeps tone playful, observational, and 100% free of slurs or mean-spirited attacks.",
      "Includes a visual Heat Level pill from Gentle Tease to Extra Crispy.",
    ],
    faqs: [
      {
        question: "Are roasts kept lighthearted and safe for friend groups?",
        answer: "Yes — jokes target relatable habits (like 47 open browser tabs, snooze buttons, and iced coffee addiction) so everyone laughs.",
      },
      {
        question: "What happens if I leave the name box blank?",
        answer: "It automatically uses witty universal phrasing suitable for any target.",
      },
      {
        question: "Want to test if your name itself holds up?",
        answer: "Hop over to Rate My Name for a full 100-point name roast/rating!",
      },
    ],
    relatedSlugs: ["random-joke-generator", "pickup-line-generator", "rate-my-name"],
  },
  {
    slug: "fake-identity-generator",
    name: "Fake Name & Address Generator",
    shortDescription: "QA-ready dummy profiles with RFC 2606 emails, 555 numbers & JSON export",
    description:
      "Generate synthetic test identities complete with first/last name, safe `example.com` email, placeholder phone, street address, job title, and DOB — downloadable as JSON or CSV for form testing.",
    category: "generators",
    icon: "🪪",
    color: "lilac",
    keywords: ["fake name generator", "fake address generator", "qa test data", "dummy user profile"],
    component: () => import("@/components/tools/FakeIdentityGenerator"),
    howItWorks: [
      "Combines curated international names, synthetic streets, and guaranteed-safe RFC 2606 `@example.com` emails & 555-style phone numbers.",
      "Supports multi-locale presets (US, UK, India, Canada) and batch generation of 1 to 10 profiles.",
      "Exports clean JSON or Copy-Card text ready for UI mockups and automated QA suites.",
    ],
    faqs: [
      {
        question: "Could generated phone numbers or emails belong to real people?",
        answer: "No — emails strictly use reserved IANA test domains (`example.com`, `example.org`) and numbers use invalid placeholder blocks so tests never spam real recipients.",
      },
      {
        question: "Can developers export multiple fake profiles as JSON?",
        answer: "Yes — switch batch count up to 10 and copy or download the structured JSON array.",
      },
      {
        question: "Is this useful for database seeding and UI previews?",
        answer: "Yes — pairs nicely with ClayTools' UUID Generator and Lorem Ipsum Generator.",
      },
    ],
    relatedSlugs: ["uuid-generator", "lorem-ipsum-generator", "password-generator"],
  },
  {
    slug: "color-palette-generator",
    name: "Color Palette Generator",
    shortDescription: "Harmonious 5-color schemes (Analogous, Triad, Pastel, Split) with locks",
    description:
      "Generate lush 5-swatch color palettes using real HSL color harmony theory — lock individual swatches, press Spacebar or click Generate, check contrast, and copy CSS variables.",
    category: "generators",
    icon: "🎨",
    color: "lilac",
    keywords: ["color palette generator", "color scheme maker", "css palette", "pastel colors"],
    component: () => import("@/components/tools/ColorPaletteGenerator"),
    howItWorks: [
      "Generates harmonious 5-color palettes via Analogous, Complementary, Triadic, Pastel Clay, or Monochrome HSL formulas.",
      "Lock any favorite swatch column while regenerating only the unlocked colors around it.",
      "Copy individual HEX codes or export all 5 colors cleanly as CSS custom properties (`--color-1`..`5`).",
    ],
    faqs: [
      {
        question: "Can I press Spacebar to cycle palettes rapidly?",
        answer: "Yes — pressing Spacebar (when not typing inside an input) generates fresh palettes smoothly.",
      },
      {
        question: "Does it show readable text contrast over each swatch?",
        answer: "Yes — each tall color stripe calculates luminance automatically to keep hex labels crisp.",
      },
      {
        question: "Want single HEX/RGB/HSL conversion?",
        answer: "Open ClayTools' Color Converter for live pixel-level color code translation.",
      },
    ],
    relatedSlugs: ["gradient-generator", "color-converter", "lucky-color-of-the-day"],
  },
  {
    slug: "gradient-generator",
    name: "Gradient Generator",
    shortDescription: "Interactive multi-stop CSS linear/radial/conic gradient studio",
    description:
      "Design silky multi-stop CSS gradients visually — tweak Linear/Radial/Conic modes, dial angles smoothly, shuffle curated presets, and copy production CSS with one tap.",
    category: "generators",
    icon: "🌈",
    color: "lilac",
    keywords: ["gradient generator", "css gradient maker", "background gradient", "ui gradient"],
    component: () => import("@/components/tools/GradientGenerator"),
    howItWorks: [
      "Supports Linear (0–360°), Radial, and Conic CSS gradient modes with 2 or 3 color stops.",
      "Includes curated pastel-clay, sunset, aurora, and neon starter presets plus Randomize.",
      "Outputs ready-to-paste `background: ...;` CSS snippets.",
    ],
    faqs: [
      {
        question: "Can I use a 3rd middle stop for richer color transitions?",
        answer: "Yes — toggle the optional middle color stop on or off to prevent muddy gray midpoints.",
      },
      {
        question: "Can I preview how white or dark text looks on my gradient?",
        answer: "An optional sample overlay heading toggles smoothly over the live gradient canvas.",
      },
      {
        question: "Does it work with Tailwind/CSS workflows?",
        answer: "Copy the standard CSS `background:` rule cleanly into any stylesheet or inline style.",
      },
    ],
    relatedSlugs: ["color-palette-generator", "color-converter", "screen-size-checker"],
  },
  {
    slug: "meme-caption-generator",
    name: "Meme Caption Generator",
    shortDescription: "Create crisp Impact-style top/bottom meme posters & PNG downloads",
    description:
      "Pick colorful illustrated meme moods, type classic top & bottom captions (or hit Auto-Caption templates), adjust font size, and export crisp PNG memes in-browser.",
    category: "generators",
    icon: "🖼️",
    color: "lilac",
    keywords: ["meme generator", "meme caption maker", "png meme creator", "top bottom text"],
    component: () => import("@/components/tools/MemeCaptionGenerator"),
    howItWorks: [
      "Renders crisp vector/canvas templates directly inside an HTML5 `<canvas>` with classic outlined Impact-style lettering.",
      "Includes quick-roll programmer, student, coffee, and weekend auto-caption presets.",
      "Also lets you upload any local photo privately and download your finished meme as a `.png` file.",
    ],
    faqs: [
      {
        question: "Can I upload my own image safely?",
        answer: "Yes — any uploaded image stays inside your local browser canvas memory and is never sent to any server.",
      },
      {
        question: "Does Download PNG work on mobile?",
        answer: "Yes — triggers a direct local PNG export from the canvas with full crisp text outlines.",
      },
      {
        question: "Need funny ideas if my mind goes blank?",
        answer: "Tap 'Random Meme Idea' to populate popular relatable top + bottom captions instantly.",
      },
    ],
    relatedSlugs: ["emoji-mixer", "roast-generator", "random-joke-generator"],
  },
  {
    slug: "business-name-generator",
    name: "Business Name Generator",
    shortDescription: "Brainstorm brandable startup names, `.com`/`.io` vibe checks & taglines",
    description:
      "Enter a core industry keyword, pick a style (Tech/AI, Cozy Studio, Modern Luxury, Playful), and spin out brandable names complete with slogan ideas.",
    category: "generators",
    icon: "🚀",
    color: "lilac",
    keywords: ["business name generator", "startup name ideas", "brand name maker", "saas naming"],
    component: () => import("@/components/tools/BusinessNameGenerator"),
    howItWorks: [
      "Blends your keyword root with linguistic suffixes (`ly`, `ify`, `nest`, `labs`, `craft`, `grid`) and stylized portmanteaus.",
      "Shows brandable domain previews (`.com`, `.io`, `.co`) and one-line positioning taglines.",
      "Click to favorite top contenders while iterating quickly.",
    ],
    faqs: [
      {
        question: "Does this verify live domain registration availability?",
        answer: "No — since ClayTools has zero third-party tracking/external lookups, domain previews show recommended handles to check with your preferred registrar.",
      },
      {
        question: "Can I rate my favorite brand ideas right after?",
        answer: "Yes — send any finalist to Rate My Name or Text to Slug Converter cleanly.",
      },
      {
        question: "Works for podcasts, YouTube channels, or side projects?",
        answer: "Yes — try keywords across Tech, Cozy/Bakery, Design, Wellness, or Creator niches.",
      },
    ],
    relatedSlugs: ["username-generator", "nickname-generator", "text-to-slug-converter"],
  },
];
