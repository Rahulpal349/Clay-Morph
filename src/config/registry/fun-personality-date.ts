import type { ToolDefinition } from "@/config/tools.config";

export const FUN_PERSONALITY_DATE_TOOLS: ToolDefinition[] = [
  // PERSONALITY & PREDICTIONS (10)
  {
    slug: "name-meaning-finder",
    name: "Name Meaning Finder",
    shortDescription: "Reveal letter numerology, origin energy & personality traits of any name",
    description:
      "Explore curated name origins alongside Pythagorean expression numerology, ruling archetype, vowel soul-urge profile, and letter-by-letter trait breakdowns.",
    category: "personality",
    icon: "✨",
    color: "lilac",
    keywords: ["name meaning", "name numerology", "personality name", "expression number"],
    component: () => import("@/components/tools/NameMeaningFinder"),
    howItWorks: [
      "Matches common first names against a curated heritage & meaning dictionary.",
      "Computes Pythagorean Expression (all letters) and Soul Urge (vowels) single-digit numbers.",
      "Combines origin notes with archetype traits in an instant animated reveal card.",
    ],
    formula: {
      title: "Pythagorean Letter Mapping",
      expression: "Expression Digit = DigitalRoot(Sum(A=1..I=9, J=1..R=9, S=1..Z=8))",
    },
    faqs: [
      {
        question: "What if my name isn't in the classic dictionary?",
        answer: "Even uncommon names receive a complete Pythagorean numerology breakdown, element affinity, and personality traits derived from your exact letters.",
      },
      {
        question: "Does capitalization or spacing change the result?",
        answer: "No — only alphabetical characters A–Z are normalized and scored consistently.",
      },
      {
        question: "Is any personal name data sent to a server?",
        answer: "No — everything runs privately inside your browser.",
      },
    ],
    relatedSlugs: ["rate-my-name", "compatibility-checker", "baby-name-generator"],
  },
  {
    slug: "lucky-number-generator",
    name: "Lucky Number Generator",
    shortDescription: "Draw daily deterministic or instant animated lucky lottery & angel numbers",
    description:
      "Spin animated numbered orbs to draw your daily personalized lucky numbers seeded by your name and today's date, or roll fresh quick-pick sets anytime.",
    category: "personality",
    icon: "🔢",
    color: "lilac",
    keywords: ["lucky number", "daily lucky numbers", "angel number", "quick pick"],
    component: () => import("@/components/tools/LuckyNumberGenerator"),
    howItWorks: [
      "Daily Lock mode hashes your optional name with today's calendar date for consistent same-day numbers.",
      "Quick Roll mode uses fresh browser randomness with bouncy ball-drop animation.",
      "Also highlights your personal Power Number and Angel Number for the day.",
    ],
    faqs: [
      {
        question: "Why do Daily Lock numbers stay the same all day?",
        answer: "Daily Lock seeds the hash with your input plus today's YYYY-MM-DD string, so checking back later today returns the same lucky draw.",
      },
      {
        question: "Can I use Quick Roll for fresh picks anytime?",
        answer: "Yes — switch to Quick Roll or tap Draw Again for brand-new randomized picks.",
      },
      {
        question: "How many numbers are drawn per set?",
        answer: "Each draw gives 6 main numbers (1–49), a bonus Powerball (1–26), and an Angel Number.",
      },
    ],
    relatedSlugs: ["lucky-color-of-the-day", "daily-horoscope", "random-number-generator"],
  },
  {
    slug: "lucky-color-of-the-day",
    name: "Lucky Color of the Day",
    shortDescription: "Discover today's signature aura hex swatch, palette & mood pairing",
    description:
      "Uncover your personalized daily color aura with a radiant animated swatch, hex/RGB codes, complementary palette, and focus affirmation.",
    category: "personality",
    icon: "🎨",
    color: "lilac",
    keywords: ["lucky color", "aura color", "daily color", "color of the day"],
    component: () => import("@/components/tools/LuckyColorOfTheDay"),
    howItWorks: [
      "Hashes your name or focus word with today's date to select one curated aura palette.",
      "Displays copyable hex code, color family psychology, and matching accent pairing.",
      "Resets automatically at midnight or lets you preview another mood seed anytime.",
    ],
    faqs: [
      {
        question: "Can I copy the hex color for design or outfits?",
        answer: "Yes — click the Copy Hex button right under the animated swatch card.",
      },
      {
        question: "Does entering my name personalize the color?",
        answer: "Yes — typing your name shifts today's hash uniquely to you while keeping the date factor.",
      },
      {
        question: "Are the color palettes accessible?",
        answer: "Each swatch includes both the aura name and exact hex value so you can explore shades visually or numerically.",
      },
    ],
    relatedSlugs: ["lucky-number-generator", "color-palette-generator", "daily-horoscope"],
  },
  {
    slug: "daily-horoscope",
    name: "Daily Horoscope Card",
    shortDescription: "Interactive 12-sign zodiac card with love, career, energy & luck ratings",
    description:
      "Pick your zodiac sign (or enter your birthday to auto-detect) and flip your daily horoscope card with animated star meters for love, career, focus, and vitality.",
    category: "personality",
    icon: "♈",
    color: "lilac",
    keywords: ["daily horoscope", "zodiac card", "astrology", "horoscope today"],
    component: () => import("@/components/tools/DailyHoroscope"),
    howItWorks: [
      "Select any of the 12 Sun signs directly or pick your birth month/day to match your sign.",
      "Generates daily deterministic Love, Focus, Energy, and Luck meter bars for today's date.",
      "Includes compatible sign pairing and a quick daily motto.",
    ],
    faqs: [
      {
        question: "Do all 12 zodiac signs update every day?",
        answer: "Yes — daily themes, scores, and lucky pairings rotate automatically with each new calendar date.",
      },
      {
        question: "Are zodiac date ranges accurate?",
        answer: "Standard Western tropical zodiac date boundaries are used to map birthdays to signs.",
      },
      {
        question: "Can I check my friend's sign too?",
        answer: "Of course — tap any of the 12 sign pills to flip cleanly to that sign's card.",
      },
    ],
    relatedSlugs: ["compatibility-checker", "spirit-animal-quiz", "fortune-cookie"],
  },
  {
    slug: "spirit-animal-quiz",
    name: "Which Animal Are You?",
    shortDescription: "5-question animated personality quiz to reveal your spirit animal",
    description:
      "Answer five quick instinct questions with smooth progress transitions to uncover your spirit animal archetype, hidden strengths, and elemental match.",
    category: "personality",
    icon: "🦊",
    color: "lilac",
    keywords: ["which animal are you", "spirit animal quiz", "personality quiz", "animal archetype"],
    component: () => import("@/components/tools/SpiritAnimalQuiz"),
    howItWorks: [
      "Weights each choice across curiosity, leadership, calm, adventure, and empathy traits.",
      "Tally scores smoothly across 5 fast scenario cards with a live progress bar.",
      "Reveals your top animal match alongside trait percentages and a one-tap retake option.",
    ],
    faqs: [
      {
        question: "How many spirit animals can I match with?",
        answer: "There are 8 distinct animal archetypes including Fox, Owl, Dolphin, Wolf, Red Panda, Hawk, Bear, and Hummingbird.",
      },
      {
        question: "Can I go back or retake the quiz?",
        answer: "Yes — you can step back during questions or retake immediately after viewing your card.",
      },
      {
        question: "Are quiz answers stored anywhere?",
        answer: "No — quiz calculations happen in memory inside your current tab.",
      },
    ],
    relatedSlugs: ["superpower-generator", "daily-horoscope", "would-you-rather"],
  },
  {
    slug: "compatibility-checker",
    name: "Compatibility Checker",
    shortDescription: "Check fun synergy scores between two names or two zodiac signs",
    description:
      "Compare two people by name chemistry or zodiac pairing with an animated heart meter, synergy score breakdown, and playful relationship insight.",
    category: "personality",
    icon: "💞",
    color: "lilac",
    keywords: ["compatibility checker", "love calculator", "zodiac match", "name match"],
    component: () => import("@/components/tools/CompatibilityChecker"),
    howItWorks: [
      "Switch between Name Chemistry mode and Zodiac Sign Pairing mode anytime.",
      "Name mode computes a symmetric deterministic match score so swapping A and B gives the same result.",
      "Zodiac mode pairs Fire, Earth, Air, and Water element dynamics with communication and trust ratings.",
    ],
    faqs: [
      {
        question: "Does order matter when entering two names?",
        answer: "No — inputs are sorted symmetrically so Alex + Sam gives the exact same percentage as Sam + Alex.",
      },
      {
        question: "Does Zodiac mode work without typing names?",
        answer: "Yes — switch to Zodiac tab and pick any two sun signs directly.",
      },
      {
        question: "Is this meant purely for entertainment?",
        answer: "Yes — treat it as a lighthearted icebreaker or party conversation starter!",
      },
    ],
    relatedSlugs: ["name-meaning-finder", "daily-horoscope", "pickup-line-generator"],
  },
  {
    slug: "rate-my-name",
    name: "Rate My Name",
    shortDescription: "Score any name out of 100 across Rhythm, Memorability, Aura & Rarity",
    description:
      "Type a name, nickname, or gamer tag to get an animated 0–100 score gauge with multi-axis badges and playful critic commentary.",
    category: "personality",
    icon: "🏆",
    color: "lilac",
    keywords: ["rate my name", "name score", "name rater", "name charisma score"],
    component: () => import("@/components/tools/RateMyName"),
    howItWorks: [
      "Analyzes vowel-to-consonant flow, syllable cadence, visual balance, and letter distinctiveness.",
      "Animates your total score out of 100 alongside four sub-score progress meters.",
      "Assigns a fun tier title like 'Main Character Energy' or 'Timeless Icon'.",
    ],
    faqs: [
      {
        question: "Why does the score stay consistent for the same name?",
        answer: "Scoring combines deterministic phonetic structure metrics and a stable letter hash so a name's rating doesn't bounce randomly.",
      },
      {
        question: "Can I rate usernames or baby names too?",
        answer: "Yes — try first names, full names, brand ideas, or nicknames.",
      },
      {
        question: "What is the highest possible rating?",
        answer: "Balanced memorable names can score up to 99/100 on our phonetic + charisma scale.",
      },
    ],
    relatedSlugs: ["name-meaning-finder", "nickname-generator", "roast-generator"],
  },
  {
    slug: "superpower-generator",
    name: "Superpower Generator",
    shortDescription: "Spin up creative superpowers complete with origin, quirk & kryptonite",
    description:
      "Roll an animated hero dossier featuring a unique superpower, signature ability, hilarious side-effect quirk, and power tier rating.",
    category: "personality",
    icon: "⚡",
    color: "lilac",
    keywords: ["superpower generator", "random superpower", "hero power", "rpg power"],
    component: () => import("@/components/tools/SuperpowerGenerator"),
    howItWorks: [
      "Optionally personalize with your name or roll pure cosmic randomness.",
      "Selects from curated elemental, cosmic, time-bending, and everyday comedy superpowers.",
      "Pairs every power with an unexpected limitation so every roll sparks a story.",
    ],
    faqs: [
      {
        question: "Great for tabletop RPGs or writing prompts?",
        answer: "Yes — copy your full hero card in one click for D&D characters, icebreakers, or creative writing.",
      },
      {
        question: "Does adding my name lock the power?",
        answer: "Using Name Match generates a power tuned to your name, while Roll Random keeps spinning new combos.",
      },
      {
        question: "Can I lock a power and roll just a quirk?",
        answer: "Click Re-roll anytime to deal a fresh complete superpower + weakness combo card.",
      },
    ],
    relatedSlugs: ["spirit-animal-quiz", "nickname-generator", "truth-or-dare"],
  },
  {
    slug: "fortune-cookie",
    name: "Fortune Cookie",
    shortDescription: "Crack an animated virtual fortune cookie with slip wisdom & lucky picks",
    description:
      "Tap the cookie to watch both halves crack apart with flying crumbs and slide out a crisp paper fortune slip plus daily lucky numbers.",
    category: "personality",
    icon: "🥠",
    color: "lilac",
    keywords: ["fortune cookie", "virtual fortune", "lucky slip", "crack cookie"],
    component: () => import("@/components/tools/FortuneCookie"),
    howItWorks: [
      "Tap the cookie button to play the crack-open wobble and shell split animation.",
      "Reveals one timeless proverb or witty modern fortune paired with lucky numbers.",
      "Tap 'Bake Another Cookie' to reset the shell and draw another slip.",
    ],
    faqs: [
      {
        question: "Can I copy my fortune slip?",
        answer: "Yes — click Copy Slip once cracked open to copy the message and lucky numbers.",
      },
      {
        question: "How many fortunes are included?",
        answer: "Over 40 original witty, uplifting, and reflective fortunes rotate without back-to-back repeats.",
      },
      {
        question: "Does it work offline?",
        answer: "Yes — like every ClayTools utility, it works completely inside your browser.",
      },
    ],
    relatedSlugs: ["magic-8-ball", "random-quote-generator", "lucky-number-generator"],
  },
  {
    slug: "magic-8-ball",
    name: "Magic 8 Ball",
    shortDescription: "Ask a yes-or-no question and shake the animated floating oracle orb",
    description:
      "Type your burning yes-or-no dilemma, click Shake the 8 Ball, and watch the glossy dark sphere rattle before floating up an illuminated triangular answer.",
    category: "personality",
    icon: "🎱",
    color: "lilac",
    popular: true,
    keywords: ["magic 8 ball", "yes or no oracle", "decision ball", "shake 8 ball"],
    component: () => import("@/components/tools/Magic8Ball"),
    howItWorks: [
      "Enter a question (or leave blank for a pure shake) and click Shake 8 Ball.",
      "Plays a tactile multi-axis shake animation while the inner blue triangle surfaces.",
      "Balances classic affirmative, hazy/try-again, and skeptical responses with color coding.",
    ],
    faqs: [
      {
        question: "How many classic answers are in the 8 Ball?",
        answer: "All 20 traditional Magic 8 Ball responses are included: 10 affirmative, 5 non-committal, and 5 negative.",
      },
      {
        question: "Are my recent questions saved?",
        answer: "Your last 5 shakes appear below the oracle during your session and can be cleared anytime.",
      },
      {
        question: "Can I click the 8 Ball directly?",
        answer: "Yes — clicking the ball itself or pressing Enter in the question field shakes it.",
      },
    ],
    relatedSlugs: ["fortune-cookie", "spin-the-wheel", "coin-flip"],
  },

  // AGE & DATE FUN (7)
  {
    slug: "age-on-planets",
    name: "Age on Other Planets",
    shortDescription: "See your exact planetary age & next birthday across all 8 planets + Pluto",
    description:
      "Enter your birth date to watch orbiting planet cards calculate your exact Martian, Jovian, Venusian, and Saturnian years plus days until your next space birthday.",
    category: "date-time",
    icon: "🪐",
    color: "yellow",
    keywords: ["age on other planets", "age on mars", "space birthday", "planet years"],
    component: () => import("@/components/tools/AgeOnPlanets"),
    howItWorks: [
      "Uses real Earth orbital-period ratios (Mercury 87.97d, Mars 686.98d, Jupiter 4,332.59d, etc.).",
      "Computes fractional planetary years as well as exact Earth days until your next birthday on each world.",
      "Highlights which planet birthday is coming up soonest.",
    ],
    formula: {
      title: "Planetary Age Formula",
      expression: "Planet Age = (Days Alive × 86400s) ÷ Planet Orbital Period (Earth Days)",
    },
    faqs: [
      {
        question: "Why am I older on Mercury and younger on Mars?",
        answer: "Mercury orbits the Sun in just 88 Earth days (~4 Mercurian years per Earth year), whereas Mars takes 687 Earth days per orbit.",
      },
      {
        question: "Does it account for leap years on Earth?",
        answer: "Yes — elapsed days are measured directly from your calendar birth date over Earth's average 365.2425-day tropical year.",
      },
      {
        question: "Does it show Mercury and Pluto too?",
        answer: "All 8 major Solar System planets plus dwarf planet Pluto are included.",
      },
    ],
    relatedSlugs: ["age-calculator", "life-in-numbers", "birthday-fun-facts"],
  },
  {
    slug: "life-in-numbers",
    name: "Life in Numbers",
    shortDescription: "Live ticking counter of your days, hours, heartbeats & breaths since birth",
    description:
      "Watch seconds tick upward in real time since your birth date alongside animated totals for heartbeats, breaths taken, sleep hours, and distance Earth orbited.",
    category: "date-time",
    icon: "⏳",
    color: "yellow",
    keywords: ["life in numbers", "heartbeats since birth", "how many days old", "life stats"],
    component: () => import("@/components/tools/LifeInNumbers"),
    howItWorks: [
      "Ticks live every second using your birth date and current browser clock.",
      "Estimates cumulative heartbeats (~72 bpm), breaths (~16/min), and Earth solar orbit distance.",
      "Calculates your next milestone round-number day (like 10,000 days alive!).",
    ],
    faqs: [
      {
        question: "Why do heartbeats and seconds keep incrementing live?",
        answer: "A 1-second timer updates the elapsed timestamp so you can literally watch your life milestones tick upward.",
      },
      {
        question: "How accurate are heartbeat and breath estimates?",
        answer: "They use typical healthy adult resting averages (72 beats/min and 16 breaths/min) for fun scale comparison.",
      },
      {
        question: "What does the 10,000-day milestone show?",
        answer: "It finds your next major round-day milestone (1k, 5k, 10k, 15k, 20k, 25k, 30k days) and the exact date it arrives.",
      },
    ],
    relatedSlugs: ["age-calculator", "age-on-planets", "heartbeat-counter"],
  },
  {
    slug: "birthday-fun-facts",
    name: "Birthday Fun Facts",
    shortDescription: "Zodiac sign, birthstone, flower, Chinese zodiac & generation from any date",
    description:
      "Turn any birth date into a rich illustrated trivia sheet showing Western sign, Chinese zodiac animal, birthstone, birth flower, generation cohort, and day-of-year index.",
    category: "date-time",
    icon: "🎂",
    color: "yellow",
    keywords: ["birthday fun facts", "birthstone", "chinese zodiac", "birth flower"],
    component: () => import("@/components/tools/BirthdayFunFacts"),
    howItWorks: [
      "Parses month, day, and year cleanly without timezone off-by-one drift.",
      "Looks up traditional birthstone, birth flower, zodiac archetype, Chinese 12-year animal + element, and generation.",
      "Shares fun calendar quirks like day-of-the-year progress percentage.",
    ],
    faqs: [
      {
        question: "Is Chinese Zodiac accurate for early January/February birthdays?",
        answer: "The lookup notes the standard Gregorian birth year and clearly explains Lunar New Year transition dates for Jan/Feb births.",
      },
      {
        question: "Does it show birth flower and birthstone colors?",
        answer: "Yes — each month's traditional gem and flower are displayed with descriptions.",
      },
      {
        question: "Can I check friends' or historical birthdays?",
        answer: "Yes — use the calendar picker to explore any date from 1900 onward.",
      },
    ],
    relatedSlugs: ["birth-weekday-finder", "age-calculator", "daily-horoscope"],
  },
  {
    slug: "birth-weekday-finder",
    name: "Day of the Week You Were Born",
    shortDescription: "Find the exact weekday you were born + classic nursery rhyme fortune",
    description:
      "Discover whether you are a 'Monday's child' or 'Saturday's child', explore your weekday's planetary lore, and preview upcoming birthdays on the same weekday.",
    category: "date-time",
    icon: "📆",
    color: "yellow",
    keywords: ["day of the week born", "what day was i born", "mondays child", "weekday finder"],
    component: () => import("@/components/tools/BirthWeekdayFinder"),
    howItWorks: [
      "Resolves any historical date to its exact Monday–Sunday calendar day.",
      "Reveals the classic 'Monday's Child' folklore verse, Norse/planetary origin, and personality lore.",
      "Finds the next years when your birthday lands on the exact same weekday again.",
    ],
    faqs: [
      {
        question: "Why does the same calendar date change weekdays every year?",
        answer: "A standard 365-day year shifts weekdays forward by 1 day (or 2 days across a Feb 29 leap year).",
      },
      {
        question: "How often does a birthday repeat on the same weekday?",
        answer: "Typically every 5, 6, or 11 years depending on leap-year boundaries.",
      },
      {
        question: "Does it handle Feb 29 leap-day birthdays?",
        answer: "Yes — valid calendar dates including Feb 29 in leap years compute accurately.",
      },
    ],
    relatedSlugs: ["birthday-fun-facts", "age-calculator", "date-difference-calculator"],
  },
  {
    slug: "time-until-weekend",
    name: "Time Until Weekend",
    shortDescription: "Live countdown clock, workweek progress bar & Friday energy meter",
    description:
      "Watch days, hours, minutes, and seconds tick down toward Friday evening — or celebrate with a live 'Weekend Mode Activated' badge when Saturday arrives.",
    category: "date-time",
    icon: "🎉",
    color: "yellow",
    keywords: ["time until weekend", "friday countdown", "weekend countdown", "workweek progress"],
    component: () => import("@/components/tools/TimeUntilWeekend"),
    howItWorks: [
      "Computes remaining time until Friday 17:00 (customizable workweek end hour or Saturday/Friday switch).",
      "Animates a live Mon–Fri progress meter bar showing what percentage of the workweek is already behind you.",
      "Switches automatically to a weekend celebration state on Saturday & Sunday.",
    ],
    faqs: [
      {
        question: "Can I customize what time my weekend starts?",
        answer: "Yes — choose Friday 5 PM (default), Friday 6 PM, or Saturday Midnight.",
      },
      {
        question: "Does it update automatically without refreshing?",
        answer: "Yes — numbers flip cleanly every second in sync with your device clock.",
      },
      {
        question: "What if it is already Saturday or Sunday?",
        answer: "The card celebrates 'Weekend Active!' and shows how much weekend freedom remains until Monday morning.",
      },
    ],
    relatedSlugs: ["festival-countdown", "countdown-timer", "pomodoro-timer"],
  },
  {
    slug: "retirement-countdown",
    name: "Retirement Countdown",
    shortDescription: "Live years, months, working days & weekends left until retirement",
    description:
      "Enter your birth date and target retirement age to see a visual career timeline bar, live countdown clock, and estimated remaining Mondays.",
    category: "date-time",
    icon: "🌴",
    color: "yellow",
    keywords: ["retirement countdown", "days until retirement", "fire countdown", "working days left"],
    component: () => import("@/components/tools/RetirementCountdown"),
    howItWorks: [
      "Pairs your birth date with any target retirement age (e.g., 50, 60, 65) or custom retirement date.",
      "Estimates remaining calendar days, Mondays, and approximate weekday workdays.",
      "Displays an interactive career-progress bar from age 22 to your chosen retirement milestone.",
    ],
    faqs: [
      {
        question: "Can early-retirement (FIRE) planners use any age?",
        answer: "Yes — adjust the target retirement age slider/input anywhere from 30 to 80.",
      },
      {
        question: "How are remaining workdays estimated?",
        answer: "Remaining days are multiplied by 5/7 (~71.4%) minus average public holidays for a realistic ballpark.",
      },
      {
        question: "Can I pair this with financial planning?",
        answer: "Yes — check our SIP Calculator and Compound Interest Calculator for savings projections.",
      },
    ],
    relatedSlugs: ["sip-calculator", "compound-interest-calculator", "time-until-weekend"],
  },
  {
    slug: "festival-countdown",
    name: "Festival & Holiday Countdown",
    shortDescription: "Live countdowns for Diwali, Holi, New Year, Christmas, Eid & Halloween",
    description:
      "Track upcoming global festivals in real time with glowing countdown tiles for Diwali, Holi, New Year's Day, Christmas, Valentine's Day, and Halloween.",
    category: "date-time",
    icon: "🪔",
    color: "yellow",
    keywords: ["days until diwali", "days until holi", "new year countdown", "festival countdown"],
    component: () => import("@/components/tools/FestivalCountdown"),
    howItWorks: [
      "Maintains multi-year calendar dates (including lunisolar Diwali & Holi dates through 2030).",
      "Automatically advances to the next upcoming occurrence as soon as a festival passes.",
      "Displays a spotlight live timer for your selected celebration plus a side-by-side upcoming list.",
    ],
    faqs: [
      {
        question: "Are Diwali and Holi dates accurate every year?",
        answer: "Yes — exact Hindu lunisolar calendar dates for Diwali and Holi are pre-mapped year-by-year so countdowns stay accurate automatically.",
      },
      {
        question: "Can I pin any festival to the main clock?",
        answer: "Click any festival pill or card to make it the live spotlight countdown.",
      },
      {
        question: "Want to count down to a custom personal event?",
        answer: "Try ClayTools' Days Until Calculator to enter any custom date or anniversary.",
      },
    ],
    relatedSlugs: ["days-until-calculator", "time-until-weekend", "countdown-timer"],
  },
];
