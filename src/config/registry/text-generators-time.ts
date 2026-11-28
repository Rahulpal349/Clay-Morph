import type { ToolDefinition } from "@/config/tools.config";

export const TEXT_GENERATOR_TIME_TOOLS: ToolDefinition[] = [
  // TEXT TOOLS
  {
    slug: "word-counter",
    name: "Word Counter",
    shortDescription: "Count words, characters, sentences, paragraphs & reading time",
    description:
      "Analyze articles, essays, and scripts in real time to get word count, character counts, sentence/paragraph counts, reading time, and top keywords.",
    category: "text-tools",
    icon: "📝",
    color: "blue",
    keywords: ["word counter", "words", "reading time", "essay counter", "text stats"],
    popular: true,
    component: () => import("@/components/tools/WordCounter"),
    howItWorks: [
      "Paste or type text directly into the editor — all 6 counters animate live.",
      "Estimated reading time uses an average adult pace of 200 words per minute.",
      "Top recurring content keywords are extracted automatically (ignoring common stop words).",
    ],
    formula: {
      title: "Reading Time Estimate",
      expression: "Reading Minutes = ceil(Total Words ÷ 200 WPM)",
    },
    faqs: [
      {
        question: "How are words separated and counted?",
        answer: "Words are counted by splitting on whitespace boundaries so extra spaces or line breaks never inflate the count.",
      },
      {
        question: "Is my text saved or uploaded anywhere?",
        answer: "Never — your writing stays exclusively inside your browser tab.",
      },
      {
        question: "Need social media character limits?",
        answer: "Open our Character Counter for live platform bars (X, Meta Description, SMS, Instagram) and UTF-8 byte length.",
      },
    ],
    relatedSlugs: ["character-counter", "case-converter", "remove-duplicate-lines"],
  },
  {
    slug: "character-counter",
    name: "Character Counter",
    shortDescription: "Track characters with/without spaces, bytes & social limits",
    description:
      "Check exact character count with and without spaces, UTF-8 byte length, line count, and progress bars against X/Twitter, SEO meta description, SMS, and Instagram limits.",
    category: "text-tools",
    icon: "🔤",
    color: "blue",
    keywords: ["character counter", "char count", "utf8 bytes", "twitter limit", "meta description"],
    component: () => import("@/components/tools/CharacterCounter"),
    howItWorks: [
      "Type or paste copy into the text area.",
      "Watch character totals, UTF-8 bytes, and platform length meters update live.",
    ],
    faqs: [
      {
        question: "Why can UTF-8 bytes be larger than the character count?",
        answer: "ASCII characters use 1 byte each, while accented letters, non-Latin scripts, and emojis use 2 to 4 bytes in UTF-8.",
      },
      {
        question: "What is the recommended SEO meta description length?",
        answer: "Search engines typically display around 150–160 characters before truncating snippets.",
      },
      {
        question: "Are spaces counted?",
        answer: "Both 'With Spaces' and 'No Spaces' counts are shown side by side.",
      },
    ],
    relatedSlugs: ["word-counter", "text-to-slug-converter", "case-converter"],
  },
  {
    slug: "case-converter",
    name: "Case Converter",
    shortDescription: "Transform text to UPPER, lower, Title, camelCase & snake_case",
    description:
      "Convert text effortlessly between UPPERCASE, lowercase, Title Case, Sentence case, camelCase, PascalCase, snake_case, and kebab-case.",
    category: "text-tools",
    icon: "🔠",
    color: "blue",
    keywords: ["case converter", "uppercase", "lowercase", "title case", "camelcase", "snake_case"],
    component: () => import("@/components/tools/CaseConverter"),
    howItWorks: [
      "Select your desired casing mode pill at the top.",
      "Paste text on the left and copy the instantly transformed result on the right.",
    ],
    faqs: [
      {
        question: "Does Title Case keep small words like 'and', 'of', 'for' lowercase?",
        answer: "Yes! Minor articles and prepositions stay lowercase unless they are the first or last word.",
      },
      {
        question: "Can it split existing camelCase into snake_case or kebab-case?",
        answer: "Yes — identifier modes automatically detect camelCase boundaries, hyphens, and underscores.",
      },
      {
        question: "Is there a character limit?",
        answer: "No artificial limit — everything transforms instantly in browser memory.",
      },
    ],
    relatedSlugs: ["text-to-slug-converter", "text-reverser", "word-counter"],
  },
  {
    slug: "text-reverser",
    name: "Text Reverser",
    shortDescription: "Reverse characters, word order, each word, or line order",
    description:
      "Flip text backward character-by-character (Unicode/emoji safe), reverse word order, reverse letters inside each word, or invert line order.",
    category: "text-tools",
    icon: "🔄",
    color: "blue",
    keywords: ["reverse text", "backwards text", "flip words", "palindrome"],
    component: () => import("@/components/tools/TextReverser"),
    howItWorks: [
      "Choose whether to reverse all characters, word order, each word individually, or lines.",
      "Unicode-aware splitting ensures emojis and accented letters don't break.",
    ],
    faqs: [
      {
        question: "Does Reverse Characters break emojis?",
        answer: "No — ClayTools uses Array.from() code-point iteration so multi-byte emojis stay intact.",
      },
      {
        question: "What is the difference between 'Reverse Word Order' and 'Reverse Each Word'?",
        answer: "'Reverse Word Order' turns 'hello world' into 'world hello', while 'Reverse Each Word' keeps word positions and produces 'olleh dlrow'.",
      },
      {
        question: "Can I use it to reverse a multiline list?",
        answer: "Yes! Pick 'Reverse Lines' to flip a list bottom-to-top.",
      },
    ],
    relatedSlugs: ["case-converter", "remove-duplicate-lines", "word-counter"],
  },
  {
    slug: "remove-duplicate-lines",
    name: "Remove Duplicate Lines",
    shortDescription: "Deduplicate lists, strip blank lines & optionally sort A–Z",
    description:
      "Clean up pasted lists, CSV columns, emails, or logs by removing duplicate lines with optional case-insensitivity, trimming, blank-line removal, and A–Z sorting.",
    category: "text-tools",
    icon: "🧹",
    color: "blue",
    keywords: ["remove duplicates", "unique lines", "deduplicate list", "clean list"],
    component: () => import("@/components/tools/RemoveDuplicateLines"),
    howItWorks: [
      "Paste your list on the left and configure matching rules (case sensitivity, whitespace trimming, empty lines, A–Z sort).",
      "See exactly how many duplicate lines were removed and copy the clean list.",
    ],
    faqs: [
      {
        question: "Does it preserve the original order of first appearances?",
        answer: "Yes! Unless you enable 'Sort A–Z', lines remain in the exact order they first appeared.",
      },
      {
        question: "Why does 'Trim whitespace' help?",
        answer: "Trailing spaces at the end of copied lines often disguise identical entries; trimming treats 'apple ' and 'apple' as duplicates.",
      },
      {
        question: "Can I make matching case-insensitive?",
        answer: "Uncheck 'Case sensitive' to deduplicate 'Apple' and 'apple' together.",
      },
    ],
    relatedSlugs: ["text-reverser", "case-converter", "random-name-picker"],
  },
  {
    slug: "lorem-ipsum-generator",
    name: "Lorem Ipsum Generator",
    shortDescription: "Generate clean Lorem Ipsum paragraphs, sentences or words",
    description:
      "Create classic placeholder copy for UI mockups, typography layouts, and wireframes by paragraphs, sentences, or exact word counts.",
    category: "text-tools",
    icon: "📄",
    color: "blue",
    keywords: ["lorem ipsum", "placeholder text", "dummy text", "mockup copy"],
    component: () => import("@/components/tools/LoremIpsumGenerator"),
    howItWorks: [
      "Choose how many paragraphs, sentences, or words you need (1–50).",
      "Toggle whether to begin with the classic 'Lorem ipsum dolor sit amet…' opening and click Copy Text.",
    ],
    faqs: [
      {
        question: "Where does Lorem Ipsum come from?",
        answer: "It originates from scrambled passages of Cicero's 45 BC philosophical work 'De finibus bonorum et malorum'.",
      },
      {
        question: "Why do designers use placeholder text?",
        answer: "Neutral Latin text keeps reviewers focused on visual hierarchy, spacing, and typography rather than reading draft copy.",
      },
      {
        question: "Can I generate a single sentence or exact word count?",
        answer: "Yes — switch between Paragraphs, Sentences, and Words anytime.",
      },
    ],
    relatedSlugs: ["word-counter", "character-counter", "text-to-slug-converter"],
  },
  {
    slug: "text-to-slug-converter",
    name: "Text to Slug Converter",
    shortDescription: "Turn headings & accented titles into clean SEO URL slugs",
    description:
      "Convert article titles and product names into clean, readable, URL-safe slugs with accent/diacritic removal and custom hyphen or underscore separators.",
    category: "text-tools",
    icon: "🔗",
    color: "blue",
    keywords: ["slug", "url slug", "permalink", "seo url", "text to slug"],
    component: () => import("@/components/tools/TextToSlugConverter"),
    howItWorks: [
      "Type or paste any title or heading.",
      "Diacritics (like é → e), punctuation, and extra spaces are normalized into clean URL segments.",
    ],
    faqs: [
      {
        question: "How are accented characters like 'Café' handled?",
        answer: "Unicode NFD normalization decomposes accents and strips diacritic marks so 'Café' cleanly becomes 'cafe'.",
      },
      {
        question: "Should I use hyphens (-) or underscores (_) for SEO URLs?",
        answer: "Hyphens (-) are strongly recommended by search engines as word separators in web URLs.",
      },
      {
        question: "Can I keep uppercase letters in slugs?",
        answer: "Yes — uncheck 'Force lowercase' if your system uses case-sensitive IDs.",
      },
    ],
    relatedSlugs: ["case-converter", "character-counter", "qr-code-generator"],
  },

  // GENERATORS
  {
    slug: "password-generator",
    name: "Password Generator",
    shortDescription: "Strong random passwords with Web Crypto & entropy meter",
    description:
      "Generate high-entropy passwords locally using Web Crypto (`crypto.getRandomValues`) with customizable length, character sets, and ambiguous-character filtering.",
    category: "generators",
    icon: "🔐",
    color: "lilac",
    keywords: ["password generator", "strong password", "random password", "security", "entropy"],
    popular: true,
    component: () => import("@/components/tools/PasswordGenerator"),
    howItWorks: [
      "Adjust password length (6–64 characters) and enable uppercase, lowercase, numbers, or symbols.",
      "Every enabled character type is guaranteed to appear at least once, shuffled via Fisher-Yates.",
      "View real-time entropy in bits and copy in one tap.",
    ],
    formula: {
      title: "Shannon Entropy Estimate",
      expression: "Entropy (bits) = Length × log₂(Character Pool Size)",
    },
    faqs: [
      {
        question: "How random are the generated passwords?",
        answer: "Passwords use your browser's cryptographically secure `crypto.getRandomValues()` API with rejection sampling to eliminate modulo bias.",
      },
      {
        question: "Are generated passwords ever logged or transmitted?",
        answer: "Never. Creation happens 100% in browser memory and vanishes when you leave.",
      },
      {
        question: "What is considered a strong password entropy?",
        answer: "60+ bits is strong for everyday accounts, and 85+ bits (e.g., 16 mixed characters) resists offline brute-force attacks.",
      },
    ],
    relatedSlugs: ["uuid-generator", "random-number-generator", "qr-code-generator"],
  },
  {
    slug: "random-number-generator",
    name: "Random Number Generator",
    shortDescription: "Pick unbiased random integers within any range",
    description:
      "Generate one or up to 200 cryptographically unbiased random integers inside a custom min–max range with optional uniqueness and ascending sort.",
    category: "generators",
    icon: "🎰",
    color: "lilac",
    keywords: ["random number", "rng", "lottery numbers", "randomizer", "integer"],
    component: () => import("@/components/tools/RandomNumberGenerator"),
    howItWorks: [
      "Enter integer Min and Max bounds and how many numbers to draw (1–200).",
      "Toggle 'Unique numbers only' for raffles or lottery picks without repeats.",
    ],
    faqs: [
      {
        question: "Are Min and Max both inclusive?",
        answer: "Yes! Entering 1 to 100 can return both 1 and 100 with equal probability.",
      },
      {
        question: "How does it avoid bias?",
        answer: "Rejection sampling over `crypto.getRandomValues()` ensures every integer in the range has identical probability.",
      },
      {
        question: "Can I draw multiple unique numbers at once?",
        answer: "Yes — set quantity up to 200 (as long as the span Max − Min + 1 is at least as large as your quantity).",
      },
    ],
    relatedSlugs: ["dice-roller", "random-name-picker", "coin-flip"],
  },
  {
    slug: "random-name-picker",
    name: "Random Name Picker",
    shortDescription: "Draw fair raffle winners & random items from any list",
    description:
      "Paste names, teams, or choices and pick one or multiple fair winners using cryptographic Fisher-Yates shuffling — with optional winner removal.",
    category: "generators",
    icon: "🎉",
    color: "lilac",
    keywords: ["random name picker", "wheel of names", "raffle", "giveaway picker", "draw"],
    component: () => import("@/components/tools/RandomNamePicker"),
    howItWorks: [
      "Enter one name per line (or comma-separated).",
      "Set how many winners to pick and tap 'Pick Random Winner'.",
      "Enable 'Remove picked winner(s)' to draw sequential rounds without repeats.",
    ],
    faqs: [
      {
        question: "Is every name guaranteed an equal chance?",
        answer: "Yes — the full list is shuffled via a cryptographically seeded Fisher-Yates shuffle.",
      },
      {
        question: "Can I draw 3 winners in one click?",
        answer: "Yes! Set Number of Winners to 3 to select 3 distinct entries at once.",
      },
      {
        question: "How should I format my list?",
        answer: "Either one entry per line or comma-separated — blank entries are ignored automatically.",
      },
    ],
    relatedSlugs: ["random-number-generator", "remove-duplicate-lines", "dice-roller"],
  },
  {
    slug: "dice-roller",
    name: "Dice Roller",
    shortDescription: "Roll 1–12 polyhedral dice (d4, d6, d8, d10, d12, d20, d100)",
    description:
      "Roll virtual tabletop and board game dice from d4 to d100, see individual die tiles, total sum, and roll average instantly.",
    category: "generators",
    icon: "🎲",
    color: "lilac",
    keywords: ["dice roller", "d20", "d6", "dnd dice", "tabletop", "roll dice"],
    component: () => import("@/components/tools/DiceRoller"),
    howItWorks: [
      "Select a die type (d4, d6, d8, d10, d12, d20, or d100) and drag the slider for 1 to 12 dice.",
      "Tap Roll to generate unbiased dice values via Web Crypto.",
    ],
    faqs: [
      {
        question: "Which dice types are supported?",
        answer: "All standard RPG polyhedral dice: d4, d6, d8, d10, d12, d20, and percentile d100.",
      },
      {
        question: "Are the rolls truly fair?",
        answer: "Yes — rejection-sampled `crypto.getRandomValues` ensures exact uniform odds per face.",
      },
      {
        question: "Can I copy the individual rolls?",
        answer: "Yes, Copy Result formats both the individual die values and the total sum.",
      },
    ],
    relatedSlugs: ["coin-flip", "random-number-generator", "random-name-picker"],
  },
  {
    slug: "coin-flip",
    name: "Coin Flip",
    shortDescription: "Flip 1 or multiple coins with live Heads/Tails tally",
    description:
      "Toss a fair virtual coin (or flip up to 10 coins at once) to settle quick choices, run probability tests, and track session Heads vs. Tails totals.",
    category: "generators",
    icon: "🪙",
    color: "lilac",
    keywords: ["coin flip", "heads or tails", "coin toss", "50/50", "decision maker"],
    component: () => import("@/components/tools/CoinFlip"),
    howItWorks: [
      "Choose how many coins to flip at once (1 to 10).",
      "Tap Flip Coin to generate an unbiased 50/50 outcome and update your session tally.",
    ],
    faqs: [
      {
        question: "Is the probability strictly 50/50?",
        answer: "Yes — each coin flip uses an unbiased 2-outcome cryptographic random draw.",
      },
      {
        question: "Can I flip 10 coins at once for statistics experiments?",
        answer: "Yes! Pick 10 coins to see the Heads/Tails breakdown and individual badges.",
      },
      {
        question: "How do I reset the session tally?",
        answer: "Click Reset in the result card action bar to clear the counter.",
      },
    ],
    relatedSlugs: ["dice-roller", "random-name-picker", "random-number-generator"],
  },
  {
    slug: "qr-code-generator",
    name: "QR Code Generator",
    shortDescription: "Generate crisp scannable QR codes & download PNG or SVG",
    description:
      "Create custom QR codes for URLs, text, contact info, or Wi-Fi strings completely offline in your browser — customize colors, error correction, and export PNG or SVG.",
    category: "generators",
    icon: "📱",
    color: "lilac",
    keywords: ["qr code", "qr generator", "barcode", "svg qr", "png qr"],
    popular: true,
    component: () => import("@/components/tools/QrCodeGenerator"),
    howItWorks: [
      "Enter any link, message, or Wi-Fi configuration text.",
      "Pick foreground/background colors and choose an error-correction level (L, M, Q, or H).",
      "Download your crisp QR code as a scalable SVG or high-resolution PNG.",
    ],
    faqs: [
      {
        question: "Do these QR codes expire?",
        answer: "Never! ClayTools creates direct static QR codes encoding your exact text — no tracking redirects or expiration.",
      },
      {
        question: "Which error correction level should I choose?",
        answer: "Medium (M, 15%) works well for screens and clean prints; High (H, 30%) helps if printed on curved or weathered surfaces.",
      },
      {
        question: "Should foreground always be darker than background?",
        answer: "Yes — phone camera scanners rely on strong contrast between dark modules and a light background.",
      },
    ],
    relatedSlugs: ["text-to-slug-converter", "color-converter", "password-generator"],
  },
  {
    slug: "color-converter",
    name: "Color Picker / Hex to RGB",
    shortDescription: "Convert HEX, RGB, HSL & CMYK with WCAG contrast ratios",
    description:
      "Pick any color visually or type a HEX code to convert instantaneously between HEX, RGB, HSL, and CMYK while checking WCAG contrast against white and dark text.",
    category: "generators",
    icon: "🎨",
    color: "lilac",
    keywords: ["color picker", "hex to rgb", "rgb to hex", "hsl", "cmyk", "wcag contrast"],
    component: () => import("@/components/tools/ColorConverter"),
    howItWorks: [
      "Use the native color swatch picker, adjust R/G/B sliders, or paste a 3- or 6-digit HEX code.",
      "Copy ready-to-paste CSS HEX, RGB, HSL, or print CMYK values immediately.",
    ],
    formula: {
      title: "WCAG 2.1 Contrast Ratio",
      expression: "Contrast = (L₁ + 0.05) ÷ (L₂ + 0.05)",
    },
    faqs: [
      {
        question: "What WCAG contrast ratio passes AA accessibility?",
        answer: "Normal body text needs at least 4.5:1 contrast, and large headings/UI components need at least 3.0:1.",
      },
      {
        question: "Are 3-digit shorthand hex codes like #F6C supported?",
        answer: "Yes — 3-digit hex codes expand automatically into 6-digit format.",
      },
      {
        question: "How accurate is screen RGB to print CMYK?",
        answer: "The CMYK percentages use standard unprofiled RGB conversion; calibrated ICC print profiles can differ slightly on press.",
      },
    ],
    relatedSlugs: ["qr-code-generator", "number-base-converter", "ratio-calculator"],
  },
  {
    slug: "uuid-generator",
    name: "UUID Generator",
    shortDescription: "Bulk generate RFC 4122 UUID v4 identifiers in one click",
    description:
      "Generate 1 to 50 cryptographically random RFC 4122 Version 4 UUIDs with optional uppercase formatting and hyphen removal.",
    category: "generators",
    icon: "🆔",
    color: "lilac",
    keywords: ["uuid", "guid", "uuid v4", "unique id", "developer tool"],
    component: () => import("@/components/tools/UuidGenerator"),
    howItWorks: [
      "Choose how many UUID v4 strings you need (1–50) and toggle uppercase or hyphens.",
      "Copy individual IDs or grab the whole batch with 'Copy All'.",
    ],
    faqs: [
      {
        question: "What version of UUID does this generate?",
        answer: "Standard RFC 4122 Version 4 (random) UUIDs using `crypto.randomUUID()` / `crypto.getRandomValues()`.",
      },
      {
        question: "What is the chance of two UUID v4 values colliding?",
        answer: "Each v4 UUID contains 122 random bits (~5.3 × 10³⁶ possibilities), making accidental collision astronomically improbable.",
      },
      {
        question: "Can I strip hyphens for compact database tokens?",
        answer: "Yes — uncheck 'Include hyphens (-)' to output 32-character hex strings.",
      },
    ],
    relatedSlugs: ["password-generator", "number-base-converter", "random-number-generator"],
  },

  // TIME TOOLS
  {
    slug: "stopwatch",
    name: "Stopwatch",
    shortDescription: "High-precision stopwatch with split & total lap times",
    description:
      "Measure elapsed time down to centiseconds with `performance.now()` drift-free timing and instant split/lap recording.",
    category: "date-time",
    icon: "⏱️",
    color: "yellow",
    keywords: ["stopwatch", "lap timer", "chronometer", "elapsed time", "workout timer"],
    component: () => import("@/components/tools/StopwatchTool"),
    howItWorks: [
      "Tap Start to track elapsed time accurately using `performance.now()`.",
      "Tap Lap anytime while running to record split intervals alongside cumulative lap totals.",
    ],
    faqs: [
      {
        question: "Why does it stay accurate even if frames slow down?",
        answer: "Unlike simple counter intervals that drift, elapsed time is computed directly against `performance.now()` timestamps.",
      },
      {
        question: "What is the difference between split time and total time?",
        answer: "Split time (+MM:SS.cc) measures only the interval since your previous lap; total time shows elapsed time from start.",
      },
      {
        question: "Can I pause and resume without losing laps?",
        answer: "Yes — Pause preserves your elapsed time and recorded lap list until you click Reset.",
      },
    ],
    relatedSlugs: ["countdown-timer", "pomodoro-timer", "time-converter"],
  },
  {
    slug: "countdown-timer",
    name: "Countdown Timer",
    shortDescription: "Custom timer with quick presets, progress bar & soft chime",
    description:
      "Set a countdown for cooking, workouts, presentations, or breaks with instant 1–30 minute presets, live progress bar, and a gentle Web Audio completion chime.",
    category: "date-time",
    icon: "⏲️",
    color: "yellow",
    keywords: ["countdown timer", "alarm timer", "kitchen timer", "study timer"],
    component: () => import("@/components/tools/CountdownTimer"),
    howItWorks: [
      "Choose a quick preset (1, 3, 5, 10, 15, 30 min) or type custom Hours/Minutes/Seconds and click Apply.",
      "Tap Start to run the countdown — a gentle Web Audio chime plays when time reaches zero.",
    ],
    faqs: [
      {
        question: "Does the chime require downloading an audio file?",
        answer: "No — ClayTools synthesizes a soft two-note chime directly with your browser's Web Audio API.",
      },
      {
        question: "Can I pause and resume mid-countdown?",
        answer: "Yes! Pause freezes the remaining time and Start picks up right where you left off.",
      },
      {
        question: "What is the longest countdown I can set?",
        answer: "Up to 99 hours, 59 minutes, and 59 seconds.",
      },
    ],
    relatedSlugs: ["pomodoro-timer", "stopwatch", "days-until-calculator"],
  },
  {
    slug: "pomodoro-timer",
    name: "Pomodoro Timer",
    shortDescription: "25m Focus / 5m Short Break / 15m Long Break productivity timer",
    description:
      "Stay focused without burnout using the classic Pomodoro Technique: 25-minute deep work sprints paired with 5-minute short breaks and 15-minute long breaks.",
    category: "date-time",
    icon: "🍅",
    color: "yellow",
    keywords: ["pomodoro", "focus timer", "study timer", "25 5 timer", "productivity"],
    component: () => import("@/components/tools/PomodoroTimer"),
    howItWorks: [
      "Start a 25-minute Focus Session and work on one clear task until the gentle chime.",
      "Switch to a 5-minute Short Break (or 15-minute Long Break after 4 sessions).",
      "Completed focus sprints are tallied automatically for your session.",
    ],
    faqs: [
      {
        question: "What is the Pomodoro Technique?",
        answer: "Developed by Francesco Cirillo, it structures work into focused 25-minute intervals separated by deliberate short breaks to maintain mental clarity.",
      },
      {
        question: "Does it play a sound when a session finishes?",
        answer: "Yes — a pleasant two-tone Web Audio chime rings gently at the end of every focus or break block.",
      },
      {
        question: "Can I jump directly to a break if needed?",
        answer: "Yes — tap Short Break or Long Break at the top anytime.",
      },
    ],
    relatedSlugs: ["countdown-timer", "stopwatch", "world-clock"],
  },
  {
    slug: "world-clock",
    name: "World Clock",
    shortDescription: "Live ticking clocks across global cities in 12h or 24h",
    description:
      "Monitor live local times across New York, London, Mumbai, Tokyo, Sydney, and more side by side — add or remove cities and toggle 12-hour/24-hour display.",
    category: "date-time",
    icon: "🕰️",
    color: "yellow",
    keywords: ["world clock", "global time", "current time", "cities time", "utc clock"],
    component: () => import("@/components/tools/WorldClock"),
    howItWorks: [
      "View your local time at the top alongside pinned global cities below.",
      "Use 'Add City' to pin additional time zones or click the trash icon to remove cities.",
      "Toggle between 12h AM/PM and 24h military formats in one click.",
    ],
    faqs: [
      {
        question: "Do the world clocks update automatically for Daylight Saving Time?",
        answer: "Yes — every city uses official IANA time zone rules via your browser's `Intl.DateTimeFormat` API.",
      },
      {
        question: "Does the World Clock work offline?",
        answer: "Yes! All time zone calculations run locally against your device clock.",
      },
      {
        question: "Need to convert a future meeting time instead of checking 'now'?",
        answer: "Use our Time Zone Converter to translate any future date and time between zones.",
      },
    ],
    relatedSlugs: ["time-zone-converter", "time-converter", "countdown-timer"],
  },
];
