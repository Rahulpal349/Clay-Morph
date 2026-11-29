import type { ToolDefinition } from "@/config/tools.config";

export const FUN_UTILITIES_TRACKERS_TOOLS: ToolDefinition[] = [
  // FUN MINI UTILITIES (8 — mapped across health, helpers, text-tools)
  {
    slug: "heartbeat-counter",
    name: "Heartbeat Counter",
    shortDescription: "Tap-along pulse BPM tapper with animated heart graphic & target zones",
    description:
      "Tap gently in rhythm with your pulse (using spacebar or touch button) to measure real-time beats per minute with a pulsing heart animation and target fitness zone readout.",
    category: "health",
    icon: "💓",
    color: "pink",
    keywords: ["heartbeat counter", "bpm tapper", "pulse rate tap", "heart rate counter"],
    component: () => import("@/components/tools/HeartbeatCounter"),
    howItWorks: [
      "Measures rolling inter-tap intervals cleanly across your last 8 taps (smoothing out tiny jitter).",
      "Synchronizes the pulsing clay heart SVG animation directly to your live measured BPM tempo.",
      "Displays resting vs. light/aerobic/vigorous zone badges relative to optional age.",
    ],
    formula: {
      title: "Tap Tempo Formula",
      expression: "BPM = 60,000 ms ÷ Mean Inter-Tap Interval (ms)",
    },
    faqs: [
      {
        question: "How many taps give an accurate pulse reading?",
        answer: "Usually 5–8 steady taps stabilize the BPM readout; tapping steadily for 10 seconds gives high precision.",
      },
      {
        question: "Can I also use this for music tempo (BPM)?",
        answer: "Yes! Musicians routinely use tap-BPM tools to find exact song tempos too.",
      },
      {
        question: "Is this a medical diagnostic device?",
        answer: "No — this interactive tap-tempo counter is for fitness awareness and entertainment, not clinical diagnosis.",
      },
    ],
    relatedSlugs: ["life-in-numbers", "calorie-calculator", "bmi-calculator"],
  },
  {
    slug: "color-blind-test",
    name: "Color Blind Test",
    shortDescription: "Ishihara-style multi-axis dot plates for Protan, Deutan & Tritan awareness",
    description:
      "Explore procedurally packed Ishihara-style dot plates testing Red–Green (Protan/Deutan) and Blue–Yellow (Tritan) hue separation with a practice round, real axis scoring, and local-only results. For fun and awareness only, not a medical diagnosis.",
    category: "health",
    icon: "👁️",
    color: "pink",
    keywords: [
      "color blind test",
      "ishihara plates",
      "protanopia",
      "deuteranopia",
      "tritanopia",
      "vision check",
    ],
    component: () => import("@/components/tools/ColorBlindTest"),
    howItWorks: [
      "Starts with 1 un-scored Practice Control Plate so you can practice typing the dotted numeral before scored plates begin.",
      "Draws 10 procedural Ishihara-style plates paired with a 40+ number ShuffleBag across Control, Protan (Red), Deutan (Green), and Tritan (Blue–Yellow) axes.",
      "Eliminates multiple-choice guessing — type the exact digits you perceive or click 'No Number Visible', then review every plate and axis breakdown.",
    ],
    formula: {
      title: "Multi-Axis Color Accuracy",
      expression: "Accuracy (%) = (Exact Typed Matches ÷ 10) × 100",
    },
    faqs: [
      {
        question: "Is this an official medical diagnosis?",
        answer: "No — For fun and awareness only, not a medical diagnosis. Screen calibration, OLED/IPS profiles, and Night Shift blue-light filters significantly alter color perception.",
      },
      {
        question: "How do the dot plates avoid brightness cheating?",
        answer: "Each procedural plate scatters non-overlapping variable-size circles mixing multiple luminance shades per hue family so shapes emerge from hue rather than dark/light contrast.",
      },
      {
        question: "Where are my test answers stored?",
        answer: "Strictly in your own browser's localStorage for your personal history — zero vision results leave your device.",
      },
    ],
    relatedSlugs: ["heartbeat-counter", "screen-size-checker", "reaction-time-test"],
  },
  {
    slug: "screen-size-checker",
    name: "Screen Size Checker",
    shortDescription: "Live viewport width/height, DPR retina ratio, Tailwind breakpoint & device info",
    description:
      "Inspect your live browser viewport dimensions in real time as you resize — including devicePixelRatio, screen resolution, color depth, orientation, and Tailwind CSS breakpoint badge.",
    category: "helpers",
    icon: "🖥️",
    color: "teal",
    keywords: ["screen size checker", "viewport size", "device pixel ratio", "responsive breakpoint"],
    component: () => import("@/components/tools/ScreenSizeChecker"),
    howItWorks: [
      "Listens live to window `resize` and `orientationchange` events without reloading.",
      "Reads CSS viewport pixels, physical hardware estimate (viewport × DPR), and active Tailwind breakpoint (`xs`..`2xl`).",
      "Draws a proportional mini aspect-ratio preview frame and aspect ratio (`16:9`, `9:19.5`, etc.).",
    ],
    faqs: [
      {
        question: "Why is Viewport Size smaller than my monitor's 4K resolution?",
        answer: "High-DPI/Retina displays apply OS scaling (`devicePixelRatio` of 1.5×, 2×, or 3×), so CSS layout pixels differ from physical screen dots.",
      },
      {
        question: "Does it show touch support and dark-mode preference?",
        answer: "Yes — touch capability, orientation, and OS color-scheme preferences appear in the diagnostics grid.",
      },
      {
        question: "Can developers copy the diagnostic snapshot?",
        answer: "Click Copy Report anytime to paste clean viewport details into bug reports.",
      },
    ],
    relatedSlugs: ["gradient-generator", "color-converter", "stopwatch"],
  },
  {
    slug: "morse-code-translator",
    name: "Morse Code Translator",
    shortDescription: "Two-way Text ↔ Morse translator with Web Audio beeps & blinking flashlight",
    description:
      "Convert English letters, numbers, and punctuation to ITU Morse code (`·` and `−`) or decode dots/dashes back to text — complete with real-time audio beeper and pulsing signal lamp.",
    category: "text-tools",
    icon: "📡",
    color: "blue",
    keywords: ["morse code translator", "morse audio", "dots and dashes", "sos morse"],
    component: () => import("@/components/tools/MorseCodeTranslator"),
    howItWorks: [
      "Follows International ITU Morse Code timings: 1 dot = base unit, dash = 3 units, word gap (` / `) = 7 units.",
      "Plays crisp 650 Hz sine-wave Web Audio tones while illuminating an animated signal beacon SVG.",
      "Supports speed adjustment (WPM) and instant Swap Text ↔ Morse.",
    ],
    faqs: [
      {
        question: "How are word boundaries separated when typing Morse?",
        answer: "Separate individual letters with a space and whole words with ` / ` (slash surrounded by spaces).",
      },
      {
        question: "Can I adjust Morse playback speed?",
        answer: "Yes — drag the speed slider between slow beginner (8 WPM) and brisk operator pace (24 WPM).",
      },
      {
        question: "Includes quick SOS / Hello presets?",
        answer: "Tap the SOS or Hello World chips to load and test audio/light signaling in one click.",
      },
    ],
    relatedSlugs: ["binary-translator", "pig-latin-translator", "emoji-translator"],
  },
  {
    slug: "binary-translator",
    name: "Binary Translator",
    shortDescription: "Convert UTF-8 text into 8-bit binary bytes (`01001000`) & decode back live",
    description:
      "Translate plain text smoothly into grouped 8-bit ASCII/UTF-8 binary octets — or decode `0`/`1` bitstrings back into readable text with byte-by-byte inspection chips.",
    category: "text-tools",
    icon: "💾",
    color: "blue",
    keywords: ["binary translator", "text to binary", "binary to text", "8-bit ascii"],
    component: () => import("@/components/tools/BinaryTranslator"),
    howItWorks: [
      "Uses standard `TextEncoder` / `TextDecoder` UTF-8 encoding so even emojis convert cleanly to multi-byte binary.",
      "Includes optional space-separated bytes vs. compact raw bitstream toggle.",
      "Visualizes individual character → decimal → 8-bit binary chips below the editor.",
    ],
    faqs: [
      {
        question: "Does Binary Translator support emojis and accented letters?",
        answer: "Yes — UTF-8 encoding translates multi-byte characters accurately instead of truncating to 7-bit ASCII.",
      },
      {
        question: "What happens if a binary input isn't a multiple of 8 bits?",
        answer: "Spaced bytes pad gracefully, and the validator gently highlights invalid non-0/1 characters when decoding.",
      },
      {
        question: "Want hex, octal, and decimal number math?",
        answer: "Check out ClayTools' Number Base Converter for numeric radix conversions.",
      },
    ],
    relatedSlugs: ["morse-code-translator", "number-base-converter", "pig-latin-translator"],
  },
  {
    slug: "pig-latin-translator",
    name: "Pig Latin Translator",
    shortDescription: "Playful English to Pig Latin converter preserving punctuation & caps",
    description:
      "Turn sentences, stories, and chat messages into smooth Pig Latin (`way` for vowels, moved consonant clusters + `ay`) with capitalized title preservation and instant word breakdown.",
    category: "text-tools",
    icon: "🐷",
    color: "blue",
    keywords: ["pig latin translator", "igpay atinlay", "english to pig latin", "word cipher"],
    component: () => import("@/components/tools/PigLatinTranslator"),
    howItWorks: [
      "Moves leading consonant clusters (like `ch`, `sh`, `str`, `qu`) before adding `-ay`.",
      "Vowel-starting words append `-way` (or `-yay` depending on dialect toggle).",
      "Preserves sentence capitalization, commas, quotes, and question marks accurately.",
    ],
    faqs: [
      {
        question: "How are consonant blends like 'street' handled?",
        answer: "The entire initial cluster (`str`) moves to the end, turning 'street' into 'eetstray'.",
      },
      {
        question: "Can I switch between `-way` and `-yay` vowel endings?",
        answer: "Yes — pick your preferred vowel suffix right in the translator options bar.",
      },
      {
        question: "Does punctuation get scrambled?",
        answer: "No — commas, periods, exclamation marks, and emojis stay anchored in their exact positions.",
      },
    ],
    relatedSlugs: ["emoji-translator", "text-reverser", "morse-code-translator"],
  },
  {
    slug: "emoji-translator",
    name: "Emoji Translator",
    shortDescription: "Translate everyday sentences into expressive emoji-packed text & back",
    description:
      "Replace or enrich ordinary words with smart matching emojis across food, tech, feelings, weather, animals, and travel — or decode emoji-heavy lines cleanly.",
    category: "text-tools",
    icon: "🥳",
    color: "blue",
    keywords: ["emoji translator", "text to emoji", "emojify text", "emoji decoder"],
    component: () => import("@/components/tools/EmojiTranslator"),
    howItWorks: [
      "Matches over 200 common nouns, verbs, emotions, and idioms cleanly at word boundaries.",
      "Choose 'Emoji Replace' (compact visual shorthand) or 'Keep Word + Emoji' (playful social caption boost).",
      "Reverse mode converts recognizable emojis back into plain English words.",
    ],
    faqs: [
      {
        question: "Which style works best for social posts?",
        answer: "'Enrich (Word + Emoji)' keeps text completely readable while splashing colorful icons beside matching keywords.",
      },
      {
        question: "Does Replace mode handle plurals nicely?",
        answer: "Common singular and plural forms (like cat/cats, coffee, pizza, happy) match cleanly.",
      },
      {
        question: "Want to invent brand-new hybrid emojis?",
        answer: "Hop over to our Emoji Mixer to mash any two emojis together!",
      },
    ],
    relatedSlugs: ["emoji-mixer", "fancy-text-generator", "pig-latin-translator"],
  },
  {
    slug: "text-to-handwriting",
    name: "Text to Handwriting",
    shortDescription: "Render typed notes onto ruled notebook sheets & download crisp PNG pages",
    description:
      "Turn typed essays, letters, or study notes into natural handwritten script on lined notebook paper — pick blue/black/purple ballpoint ink, paper style, and export a PNG image.",
    category: "text-tools",
    icon: "🖋️",
    color: "blue",
    keywords: ["text to handwriting", "handwritten notes generator", "notebook png", "cursive generator"],
    component: () => import("@/components/tools/TextToHandwriting"),
    howItWorks: [
      "Draws ruled or dot-grid notebook textures onto a crisp HTML5 canvas with authentic slight baseline organic variance.",
      "Choose from classic Ballpoint Blue, Gel Black, Fountain Indigo, or Rose Ink colors and 3 handwriting styles.",
      "Downloads your finished page directly as a shareable `.png` without watermarks.",
    ],
    faqs: [
      {
        question: "Are the handwritten pages completely watermark-free?",
        answer: "Yes — every exported PNG is crisp and clean with zero watermarks.",
      },
      {
        question: "Can I adjust font size and line spacing?",
        answer: "Yes — resize script scale or switch between Ruled, Blank Cream, and Grid paper styles.",
      },
      {
        question: "Is my written text uploaded anywhere?",
        answer: "No — canvas rendering happens 100% privately inside your browser tab.",
      },
    ],
    relatedSlugs: ["fancy-text-generator", "word-counter", "meme-caption-generator"],
  },
  {
    slug: "ascii-art-generator",
    name: "ASCII Art Generator",
    shortDescription: "Convert text into bold multi-line ASCII banners & decorative frames",
    description:
      "Turn words, project titles, or code file headers into classic multi-line ASCII block letters across Banner, Slant, Mini, and Boxed styles ready for READMEs and terminals.",
    category: "text-tools",
    icon: "💻",
    color: "blue",
    keywords: ["ascii art generator", "ascii text banner", "terminal art", "code comment banner"],
    component: () => import("@/components/tools/AsciiArtGenerator"),
    howItWorks: [
      "Builds custom bitmap/glyph ASCII matrices letter by letter cleanly in monospace alignment.",
      "Supports Standard Block, Compact Mini, `#` Code-Comment Box, and `/* C-Style */` headers.",
      "Includes horizontal scroll preview and one-click Copy Banner.",
    ],
    faqs: [
      {
        question: "Great for GitHub READMEs or Python/JS file headers?",
        answer: "Yes — toggle 'Wrap as Code Comment' to auto-prefix lines with `//` or `#` cleanly.",
      },
      {
        question: "How long can my banner text be?",
        answer: "Short titles (up to ~14 characters) render crispest on desktop and terminal widths of 80 columns.",
      },
      {
        question: "Does Copy preserve exact monospace spaces?",
        answer: "Yes — plain spaces and line endings copy accurately without HTML tags.",
      },
    ],
    relatedSlugs: ["fancy-text-generator", "binary-translator", "text-to-slug-converter"],
  },

  // TRACKERS & CHALLENGES (6)
  {
    slug: "water-intake-tracker",
    name: "Water Intake Tracker",
    shortDescription: "Interactive animated hydration wave bottle with custom daily ml/oz goals",
    description:
      "Tap quick glass, bottle, or mug presets to watch an animated liquid wave fill your daily hydration vessel toward your personalized ml/fl-oz target — saved locally every day.",
    category: "trackers",
    icon: "💧",
    color: "green",
    keywords: ["water intake tracker", "hydration tracker", "water glass counter", "daily water goal"],
    component: () => import("@/components/tools/WaterIntakeTracker"),
    howItWorks: [
      "Quick-add buttons (`+250 ml` Glass, `+500 ml` Bottle, `+750 ml` Flask) and `-250 ml` undo adjustment.",
      "Animates a real-time rising wave level inside an interactive clay hydration bottle SVG.",
      "Persists today's intake and custom goal cleanly in browser localStorage and resets fresh on new calendar days.",
    ],
    faqs: [
      {
        question: "Can I track in ounces instead of milliliters?",
        answer: "Yes — switch cleanly between `ml` and `fl oz` units anytime.",
      },
      {
        question: "What happens at midnight?",
        answer: "New calendar dates start at 0% cleanly while logging previous day completions in your 7-day check strip.",
      },
      {
        question: "How much daily water is standard?",
        answer: "Common defaults start around 2,000–2,500 ml (68–85 oz) depending on activity and climate; adjust your goal anytime.",
      },
    ],
    relatedSlugs: ["habit-streak-tracker", "calorie-calculator", "heartbeat-counter"],
  },
  {
    slug: "habit-streak-tracker",
    name: "Habit Streak Tracker",
    shortDescription: "Build daily routines with animated check-ins, flame streaks & 7-day grid",
    description:
      "Create custom habits (Reading, Workout, Hydrate, Deep Work), tap daily check-ins for celebratory micro-bounces, and watch consecutive flame streaks + 7-day completion bars grow.",
    category: "trackers",
    icon: "🔥",
    color: "green",
    keywords: ["habit streak tracker", "daily routine tracker", "habit check-in", "streak counter"],
    component: () => import("@/components/tools/HabitStreakTracker"),
    howItWorks: [
      "Ships with 3 starter habits you can customize, toggle, or delete anytime.",
      "Automatically recalculates consecutive-day flame streaks whenever today's box is checked.",
      "Displays a clean 7-day visual mini-calendar pill strip for every habit stored locally.",
    ],
    faqs: [
      {
        question: "Do my habit streaks stay saved if I close the browser?",
        answer: "Yes — everything persists locally inside your browser's `localStorage` on this device.",
      },
      {
        question: "Does checking and unchecking today break earlier days?",
        answer: "No — toggling today cleanly adds/removes today's date without losing prior streak history.",
      },
      {
        question: "How many habits can I add?",
        answer: "Add as many daily habits as you want with your choice of emoji icon.",
      },
    ],
    relatedSlugs: ["water-intake-tracker", "daily-challenge-generator", "mood-tracker"],
  },
  {
    slug: "mood-tracker",
    name: "Mood Tracker",
    shortDescription: "1-tap emoji mood check-ins with quick reflection notes & 14-day timeline",
    description:
      "Log how you feel in seconds across 5 colorful expressive moods (Radiant, Calm, Neutral, Stressed, Low), capture optional short tags, and spot emotional trends cleanly.",
    category: "trackers",
    icon: "🌤️",
    color: "green",
    keywords: ["mood tracker", "daily mood log", "mental wellness check-in", "emotion journal"],
    component: () => import("@/components/tools/MoodTracker"),
    howItWorks: [
      "Tap an expressive clay mood orb, add an optional context tag or 1-line note, and check in instantly.",
      "Visualizes recent logs in an animated dot-and-bar mood distribution chart.",
      "Stores entries strictly inside your browser so private reflections never leave your device.",
    ],
    faqs: [
      {
        question: "Can I log more than one mood check-in per day?",
        answer: "Yes — morning, afternoon, and evening check-ins all stack chronologically with timestamps.",
      },
      {
        question: "Are my private mood notes encrypted/hidden from servers?",
        answer: "Better: ClayTools has zero user backend servers — notes never leave your own browser storage.",
      },
      {
        question: "Can I export or clear my mood history?",
        answer: "Yes — copy/download a JSON summary anytime or clear individual logs cleanly.",
      },
    ],
    relatedSlugs: ["gratitude-journal", "habit-streak-tracker", "daily-challenge-generator"],
  },
  {
    slug: "daily-challenge-generator",
    name: "Daily Challenge Generator",
    shortDescription: "Draw fun mini Wellness, Creativity, Social & Learning quests + XP tracker",
    description:
      "Break boredom or add sparkle to your week — pick a challenge category, spin up a mini quest, mark it complete with an animated XP bar, and unlock badge ranks.",
    category: "trackers",
    icon: "🎯",
    color: "green",
    keywords: ["daily challenge generator", "mini quests", "self improvement challenge", "fun tasks"],
    component: () => import("@/components/tools/DailyChallengeGenerator"),
    howItWorks: [
      "Choose across Mindful Wellness, Quick Creativity, Kindness/Social, or Brain Learning quests.",
      "Locks today's featured quest OR deals bonus rollable quests whenever you want more momentum.",
      "Completing challenges increments your local level and XP progress gauge smoothly.",
    ],
    faqs: [
      {
        question: "How long do these challenges usually take?",
        answer: "Most mini quests are designed to take 2 to 15 minutes right inside your normal day.",
      },
      {
        question: "Can I swap if a quest doesn't fit my setting right now?",
        answer: "Yes — click 'Roll New Quest' anytime to draw another challenge without penalty.",
      },
      {
        question: "Do completed XP and quest logs persist?",
        answer: "Yes — completed challenges and total XP remain saved in local storage.",
      },
    ],
    relatedSlugs: ["habit-streak-tracker", "bucket-list-maker", "water-intake-tracker"],
  },
  {
    slug: "bucket-list-maker",
    name: "Bucket List Maker",
    shortDescription: "Collect life adventures, filter by category & celebrate checkoffs",
    description:
      "Add dream travel, skills, creative goals, and personal milestones — browse one-click curated inspiration ideas, filter pending vs. done, and watch your completion meter climb.",
    category: "trackers",
    icon: "🗺️",
    color: "green",
    keywords: ["bucket list maker", "life goals checklist", "adventure tracker", "wish list"],
    component: () => import("@/components/tools/BucketListMaker"),
    howItWorks: [
      "Categorize goals across Travel, Skills & Learning, Adventure, and Creative Projects.",
      "Includes curated one-tap inspiration suggestions you can add directly to your personal list.",
      "Export your list cleanly to Markdown or plain text anytime.",
    ],
    faqs: [
      {
        question: "Is there any limit to how many bucket-list items I add?",
        answer: "No — store dozens of goals with instant search and Pending/Completed filters.",
      },
      {
        question: "Can I back up my list?",
        answer: "Click Copy Checklist to export clean Markdown checkboxes (`- [x]` / `- [ ]`) for Notion or notes apps.",
      },
      {
        question: "Does checking off an item update progress automatically?",
        answer: "Yes — the life completion bar updates smoothly with animated transition.",
      },
    ],
    relatedSlugs: ["gratitude-journal", "daily-challenge-generator", "habit-streak-tracker"],
  },
  {
    slug: "gratitude-journal",
    name: "Gratitude Journal",
    shortDescription: "Cozy 3-sparkle daily gratitude log with rotating prompts & JSON export",
    description:
      "End or start your day on a warmer note — reflect with gentle rotating prompts, jot three small wins, and revisit past grateful moments safely offline.",
    category: "trackers",
    icon: "🌻",
    color: "green",
    keywords: ["gratitude journal", "daily thankfulness", "mindfulness notes", "three good things"],
    component: () => import("@/components/tools/GratitudeJournal"),
    howItWorks: [
      "Guides a classic 'Three Good Things' entry flow alongside an optional fresh reflection prompt button.",
      "Timestamps entries automatically and groups them into cozy expandable archive cards.",
      "Export your journal cleanly as Markdown/text whenever you want a backup.",
    ],
    faqs: [
      {
        question: "Do I have to fill all 3 boxes to save an entry?",
        answer: "Nope — saving works cleanly as soon as at least one thoughtful line is entered.",
      },
      {
        question: "Can anyone else read my gratitude entries?",
        answer: "Never — entries live exclusively inside your local browser storage with zero cloud upload.",
      },
      {
        question: "Can I download my entries later?",
        answer: "Click Export Notes anytime to download or copy all logged entries chronologically.",
      },
    ],
    relatedSlugs: ["mood-tracker", "random-quote-generator", "bucket-list-maker"],
  },
];
