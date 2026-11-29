import type { ToolDefinition } from "@/config/tools.config";

export const FUN_GAMES_TOOLS: ToolDefinition[] = [
  {
    slug: "rock-paper-scissors",
    name: "Rock Paper Scissors",
    shortDescription: "Animated best-of duel against the CPU with bouncy fist countdown",
    description:
      "Play classic Rock Paper Scissors with rhythmic 3-2-1 hand pump animations, streak tracking, win-rate stats, and smooth victory feedback.",
    category: "games",
    icon: "✊",
    color: "lavender",
    keywords: ["rock paper scissors", "rps game", "quick game", "hand game"],
    component: () => import("@/components/tools/RockPaperScissors"),
    howItWorks: [
      "Pick Rock, Paper, or Scissors to trigger a synchronized fist-pump duel animation.",
      "Reveals your throw vs. CPU throw simultaneously with win/lose/draw scoring.",
      "Tracks session wins, current streak, and best streak locally.",
    ],
    faqs: [
      {
        question: "Is the CPU fair or rigged?",
        answer: "100% fair uniform randomness (1/3 probability each for Rock, Paper, and Scissors).",
      },
      {
        question: "Can I play with keyboard shortcuts?",
        answer: "Tap any large clay hand card with mouse, touch, or Tab + Enter.",
      },
      {
        question: "Can I reset my score?",
        answer: "Click Reset Score anytime to clear wins, draws, and streak counters.",
      },
    ],
    relatedSlugs: ["tic-tac-toe", "coin-flip", "dice-roller"],
  },
  {
    slug: "tic-tac-toe",
    name: "Tic Tac Toe",
    shortDescription: "Play 2-Player or challenge Easy/Medium/Unbeatable Minimax AI",
    description:
      "Classic 3×3 Xs and Os featuring animated tile pop-ins, winning line highlight, scoreboard tracking, and three difficulty modes including unbeatable Minimax.",
    category: "games",
    icon: "❌",
    color: "lavender",
    keywords: ["tic tac toe", "noughts and crosses", "xs and os", "minimax game"],
    component: () => import("@/components/tools/TicTacToe"),
    howItWorks: [
      "Choose between Solo vs. CPU (Easy, Smart, Unbeatable) or Local 2-Player pass-and-play.",
      "Each mark snaps into its 3D clay tile with smooth pop animation and highlights the winning 3-in-a-row.",
      "Unbeatable CPU evaluates all future board states via Minimax lookahead.",
    ],
    faqs: [
      {
        question: "Can the Unbeatable mode really not be beaten?",
        answer: "Yes — Minimax explores every game tree branch, so optimal play forces at least a draw.",
      },
      {
        question: "Can I switch sides or reset mid-game?",
        answer: "Tap New Round at any moment, or switch modes cleanly from the top pill bar.",
      },
      {
        question: "Does it work well on mobile touchscreens?",
        answer: "Yes — oversized chunky square tiles make single-thumb tapping effortless.",
      },
    ],
    relatedSlugs: ["memory-card-match", "rock-paper-scissors", "simon-says"],
  },
  {
    slug: "number-guessing-game",
    name: "Number Guessing Game",
    shortDescription: "Hot/Warm/Cold radar clues to hunt the secret number fast",
    description:
      "Choose Easy (1–50), Classic (1–100), or Expert (1–500) range and track temperature clues, animated guess history chips, and narrowed bounds until victory.",
    category: "games",
    icon: "🎯",
    color: "lavender",
    keywords: ["number guessing game", "guess the number", "higher lower game", "hot cold game"],
    component: () => import("@/components/tools/NumberGuessingGame"),
    howItWorks: [
      "Picks a secret integer within your selected difficulty range at round start.",
      "Tracks live minimum/maximum narrowed bounds and temperature hints (Boiling, Warm, Cool, Freezing).",
      "Saves your personal fewest-attempts record per difficulty in local storage.",
    ],
    faqs: [
      {
        question: "What is the optimal strategy for 1–100?",
        answer: "Binary search (always guessing the midpoint of your narrowed bounds) guarantees finding 1–100 in at most 7 tries.",
      },
      {
        question: "Can I press Enter to submit guesses faster?",
        answer: "Yes — pressing Enter submits immediately and clears/focuses for rapid guessing.",
      },
      {
        question: "Are my best scores saved?",
        answer: "Yes — fewest-guess records persist locally in your browser.",
      },
    ],
    relatedSlugs: ["math-speed-challenge", "random-number-generator", "word-scramble"],
  },
  {
    slug: "memory-card-match",
    name: "Memory Card Match",
    shortDescription: "3D flipping emoji pairs across 4×3, 4×4 & 6×4 brain boards",
    description:
      "Flip glossy 3D clay tiles to pair matching icons with smooth flip animations, live timer, move counter, and persistent best-move/time records.",
    category: "games",
    icon: "🃏",
    color: "lavender",
    keywords: ["memory game", "card match", "pair matching", "brain training game"],
    component: () => import("@/components/tools/MemoryCardMatch"),
    howItWorks: [
      "Deals shuffled pairs onto 12-card (Easy), 16-card (Classic), or 24-card (Challenge) grids.",
      "Each tile flips in 3D perspective; matched pairs pulse gently while mismatches flip back smoothly.",
      "Measures elapsed seconds and total moves to calculate star ratings.",
    ],
    faqs: [
      {
        question: "Can I click rapidly without breaking animations?",
        answer: "Yes — a brief input lock during mismatch flips prevents accidental 3rd-card flips.",
      },
      {
        question: "Which grid size is best for kids or quick breaks?",
        answer: "The 4×3 (6 pairs) grid finishes in under 30 seconds and fits cleanly on any phone screen.",
      },
      {
        question: "Does it save my best time?",
        answer: "Best moves and times are saved locally per session and grid size.",
      },
    ],
    relatedSlugs: ["simon-says", "tic-tac-toe", "whack-a-mole"],
  },
  {
    slug: "reaction-time-test",
    name: "Reaction Time Test",
    shortDescription: "Measure visual reflex speed down to the millisecond over 5 rounds",
    description:
      "Wait for the crimson pad to snap vibrant green, tap as fast as humanly possible, and inspect millisecond reaction times, average reflex rating, and consistency.",
    category: "games",
    icon: "⚡",
    color: "lavender",
    keywords: ["reaction time test", "reflex test", "ms reaction speed", "human benchmark"],
    component: () => import("@/components/tools/ReactionTimeTest"),
    howItWorks: [
      "Starts each trial with a randomized 1.5s–4.5s delay so you cannot pre-time the flash.",
      "Uses high-precision performance.now() timing to capture reaction delay in milliseconds.",
      "Detects false-start clicks cleanly and tracks a 5-round rolling average + personal best.",
    ],
    faqs: [
      {
        question: "What is an average human reaction time?",
        answer: "Most adults average 200–270 ms on a screen click; competitive gamers often hit 150–190 ms.",
      },
      {
        question: "Does clicking early count?",
        answer: "Clicking before green triggers a 'Too Soon!' alert and lets you retry cleanly without skewing your average.",
      },
      {
        question: "Why might mobile feel slightly slower than desktop?",
        answer: "Touchscreens and high-refresh monitors add different display/touch pipeline latencies of 10–30 ms.",
      },
    ],
    relatedSlugs: ["click-speed-test", "whack-a-mole", "simon-says"],
  },
  {
    slug: "typing-speed-test",
    name: "Typing Speed Test",
    shortDescription: "Measure real-time WPM, accuracy % & live keystroke highlights",
    description:
      "Race 30-second, 60-second, or prompt-completion sprints with instant green/red character highlighting, live Words Per Minute speedometer, and accuracy tracking.",
    category: "games",
    icon: "⌨️",
    color: "lavender",
    keywords: ["typing speed test", "wpm test", "words per minute", "keyboard speed"],
    component: () => import("@/components/tools/TypingSpeedTest"),
    howItWorks: [
      "Starts the clock automatically on your very first keystroke.",
      "Highlights every typed character green (accurate) or red (typo) in real time.",
      "Calculates net WPM (`(correctChars / 5) / minutes`) and accuracy percentage when complete.",
    ],
    formula: {
      title: "Standard Net WPM Formula",
      expression: "WPM = (Correct Characters ÷ 5) ÷ Elapsed Minutes",
    },
    faqs: [
      {
        question: "Why divide characters by 5 for WPM?",
        answer: "Five characters (including spaces) is the international standard word length used across typing benchmarks.",
      },
      {
        question: "Can I load new passages?",
        answer: "Click New Text anytime to cycle through curated tech, science, literature, and everyday prompts.",
      },
      {
        question: "Does it save my highest WPM?",
        answer: "Yes — your personal best WPM is persisted in local browser storage.",
      },
    ],
    relatedSlugs: ["word-counter", "click-speed-test", "word-scramble"],
  },
  {
    slug: "click-speed-test",
    name: "Click Speed Test (CPS)",
    shortDescription: "Tap the animated bounce pad to measure clicks per second & rank",
    description:
      "Test your clicking speed over 1s, 5s, 10s, or 30s sprints with expanding ripple waves, live CPS gauge, animal speed ranks, and best-CPS badge.",
    category: "games",
    icon: "🖱️",
    color: "lavender",
    keywords: ["click speed test", "cps test", "clicks per second", "tap speed game"],
    component: () => import("@/components/tools/ClickSpeedTest"),
    howItWorks: [
      "Timer begins automatically on your first tap or click inside the bounce arena.",
      "Every click spawns an expanding ripple animation and updates total clicks + live CPS.",
      "Awards speed ranks from Turtle (<4 CPS) up to Falcon & Cheetah (10+ CPS).",
    ],
    faqs: [
      {
        question: "Does it work for mobile screen tapping as well as mouse clicking?",
        answer: "Yes — both touch taps and mouse clicks work smoothly without double-counting.",
      },
      {
        question: "Which duration is standard for CPS benchmarks?",
        answer: "5-second and 10-second sprints are the most popular community benchmarks.",
      },
      {
        question: "Is my highest CPS saved?",
        answer: "Yes — best CPS per browser session/device is stored locally.",
      },
    ],
    relatedSlugs: ["reaction-time-test", "whack-a-mole", "typing-speed-test"],
  },
  {
    slug: "math-speed-challenge",
    name: "Math Speed Challenge",
    shortDescription: "60-second rapid-fire arithmetic sprint with streak combo multipliers",
    description:
      "Solve quick addition, subtraction, multiplication, and division puzzles before the countdown expires — rack up combo streaks for bonus points across 3 difficulty levels.",
    category: "games",
    icon: "➕",
    color: "lavender",
    keywords: ["math speed challenge", "mental math game", "quick arithmetic", "math quiz"],
    component: () => import("@/components/tools/MathSpeedChallenge"),
    howItWorks: [
      "Pick Easy, Medium, or Hard operands and launch a 60-second sprint.",
      "Correct answers trigger a streak pulse and bonus multiplier points; wrong answers briefly shake the box.",
      "Supports fast keyboard number entry or on-screen multiple-choice speed buttons.",
    ],
    faqs: [
      {
        question: "How do streak multipliers work?",
        answer: "Consecutive right answers climb from 1x up to 3x bonus points per solved equation.",
      },
      {
        question: "What operations appear in Hard mode?",
        answer: "Larger 2-digit sums/differences, mental multiplication up to 19×12, and clean integer division.",
      },
      {
        question: "Does Easy mode avoid negative numbers?",
        answer: "Yes — Easy mode guarantees positive whole-number answers.",
      },
    ],
    relatedSlugs: ["basic-calculator", "number-guessing-game", "reaction-time-test"],
  },
  {
    slug: "word-scramble",
    name: "Word Scramble",
    shortDescription: "Unscramble shuffled vocabulary words with animated letter tiles & hints",
    description:
      "Drag your brain through shuffled letter pills, tap reshuffle for fresh perspectives, unlock category hints, and build consecutive solve streaks.",
    category: "games",
    icon: "🔤",
    color: "lavender",
    keywords: ["word scramble", "anagram puzzle", "unscramble word", "word game"],
    component: () => import("@/components/tools/WordScramble"),
    howItWorks: [
      "Shuffles every word reliably so it never deals the already-solved spelling.",
      "Includes category clues and an optional reveal-first-letter hint button.",
      "Celebrates solves with a bounce animation and tracks streaks + personal best.",
    ],
    faqs: [
      {
        question: "What happens if I get stuck on a tough word?",
        answer: "Tap Reveal Hint for a definition clue, or Skip to move cleanly to the next puzzle.",
      },
      {
        question: "Can I reshuffle the letters without penalty?",
        answer: "Yes — click Reshuffle Letters anytime to reorder the scrambled tiles visually.",
      },
      {
        question: "What categories of words appear?",
        answer: "Nature, tech, space, food, music, and everyday favorites ranging from 5 to 8 letters.",
      },
    ],
    relatedSlugs: ["hangman-game", "typing-speed-test", "text-reverser"],
  },
  {
    slug: "hangman-game",
    name: "Hangman",
    shortDescription: "Animated SVG gallows word puzzle with category hints & keyboard",
    description:
      "Guess the hidden word one letter at a time while an animated SVG figure draws stroke-by-stroke on misses — includes themed categories and touch-friendly QWERTY keys.",
    category: "games",
    icon: "🪄",
    color: "lavender",
    keywords: ["hangman game", "word guessing game", "svg hangman", "puzzle game"],
    component: () => import("@/components/tools/HangmanGame"),
    howItWorks: [
      "Choose All Categories or target Animals, Countries, Food, Science, or Tech.",
      "Draws up to 6 classic body parts smoothly on incorrect guesses.",
      "Supports both on-screen clay QWERTY keys and physical desktop keyboard typing.",
    ],
    faqs: [
      {
        question: "How many wrong guesses are allowed?",
        answer: "You have 6 lives before the full SVG stick figure completes.",
      },
      {
        question: "Can I type letters on my laptop keyboard?",
        answer: "Yes — pressing A–Z keys automatically guesses unpicked letters.",
      },
      {
        question: "Are win streaks tracked?",
        answer: "Session wins, losses, and win streaks display cleanly above the puzzle board.",
      },
    ],
    relatedSlugs: ["word-scramble", "tic-tac-toe", "memory-card-match"],
  },
  {
    slug: "snake-game",
    name: "Snake",
    shortDescription: "Smooth retro arcade Snake with swipe controls, wrap toggle & high score",
    description:
      "Guide an animated gliding neon-clay snake across a crisp canvas/grid board, gobble glowing apples, choose speed & wall modes, and beat your local high score.",
    category: "games",
    icon: "🐍",
    color: "lavender",
    keywords: ["snake game", "arcade snake", "retro snake", "browser snake"],
    component: () => import("@/components/tools/SnakeGame"),
    howItWorks: [
      "Supports arrow keys, WASD, touchscreen swipe gestures, and an on-screen D-pad.",
      "Prevents instant 180-degree self-collisions inside a single tick with an input direction queue.",
      "Adjust speed from Chill to Turbo and optionally enable edge-wrapping walls.",
    ],
    faqs: [
      {
        question: "Does it play comfortably on phones without a keyboard?",
        answer: "Yes — swipe directly on the board or tap the chunky clay D-pad buttons right below it.",
      },
      {
        question: "Can I pause mid-run?",
        answer: "Press Space or tap Pause anytime without losing your score or tail length.",
      },
      {
        question: "Is my high score saved?",
        answer: "Yes — your personal Snake high score persists automatically in local storage.",
      },
    ],
    relatedSlugs: ["game-2048", "whack-a-mole", "simon-says"],
  },
  {
    slug: "game-2048",
    name: "2048",
    shortDescription: "Slide & merge pastel number tiles to reach 2048 with Undo support",
    description:
      "Slide numbered clay blocks smoothly in four directions, merge matching powers of two with bouncy pop feedback, use one-step Undo, and chase endless high scores.",
    category: "games",
    icon: "🔲",
    color: "lavender",
    popular: true,
    keywords: ["2048 game", "tile merge game", "number puzzle", "sliding block game"],
    component: () => import("@/components/tools/Game2048"),
    howItWorks: [
      "Play seamlessly using keyboard arrow keys/WASD or touchscreen swipe gestures on the board.",
      "Identical adjacent tiles merge along the slide direction, doubling value and adding to score.",
      "Includes single-move Undo plus automatic best-score persistence.",
    ],
    faqs: [
      {
        question: "Can I keep playing after creating the 2048 tile?",
        answer: "Yes! Celebrates your 2048 milestone and lets you continue chasing 4096, 8192, and higher.",
      },
      {
        question: "Does Undo restore my previous score too?",
        answer: "Yes — Undo reverts both the 4×4 board layout and your score by one full move.",
      },
      {
        question: "Are tile slides smooth on mobile touch?",
        answer: "Yes — swipe direction detection prevents accidental page scrolling while swiping on the grid.",
      },
    ],
    relatedSlugs: ["snake-game", "memory-card-match", "math-speed-challenge"],
  },
  {
    slug: "simon-says",
    name: "Simon Says",
    shortDescription: "Glowing 4-color Web Audio memory sequence challenge",
    description:
      "Watch and listen as four vibrant clay pads flash with pleasant Web Audio musical tones, then repeat the growing sequence to climb new memory rounds.",
    category: "games",
    icon: "🔴",
    color: "lavender",
    keywords: ["simon says", "memory sequence game", "pattern memory", "audio light game"],
    component: () => import("@/components/tools/SimonSays"),
    howItWorks: [
      "Appends one random color pad after each completed sequence round.",
      "Plays pleasant synthesized Web Audio chimes alongside crisp glow-and-scale pad flashes (with mute toggle).",
      "Accelerates subtly at higher rounds while saving your best streak locally.",
    ],
    faqs: [
      {
        question: "Can I play silently without sound effects?",
        answer: "Yes — toggle Sound On/Mute right beside the round scoreboard.",
      },
      {
        question: "Do higher levels get faster?",
        answer: "Yes — playback tempo trims gradually after round 5 and round 10 to raise tension cleanly.",
      },
      {
        question: "Can I use keys 1–4 instead of clicking?",
        answer: "Tap any of the 4 large circular quadrant pads on mouse or touch.",
      },
    ],
    relatedSlugs: ["memory-card-match", "whack-a-mole", "reaction-time-test"],
  },
  {
    slug: "whack-a-mole",
    name: "Whack-a-Mole",
    shortDescription: "30-second arcade mole popper with golden bonus critters & bomb hazards",
    description:
      "Tap popping clay moles out of 9 burrows before they duck back down! Catch rare golden crown moles for +3 bonus points and dodge bomb hazards.",
    category: "games",
    icon: "🔨",
    color: "lavender",
    keywords: ["whack a mole", "arcade reaction game", "mole popper", "30 second game"],
    component: () => import("@/components/tools/WhackAMole"),
    howItWorks: [
      "Standard moles score +1, rare Golden Moles score +3, and dodging Bombs prevents -3 penalty.",
      "Moles pop up smoothly from burrows with shorter intervals in the final 10 seconds.",
      "Displays live floating score hits and persists your arcade high score.",
    ],
    faqs: [
      {
        question: "How long is one round of Whack-a-Mole?",
        answer: "Each fast arcade sprint lasts 30 seconds — ideal for quick desk or coffee breaks.",
      },
      {
        question: "What do the sparkles and bombs mean?",
        answer: "Golden crown moles grant +3 bonus points, while red fuse bombs deduct 3 points if accidentally tapped.",
      },
      {
        question: "Does it prevent accidental double-whacks on the same mole?",
        answer: "Yes — whacking a mole immediately scores it and starts its hide reaction.",
      },
    ],
    relatedSlugs: ["click-speed-test", "reaction-time-test", "snake-game"],
  },
];
