import type { ToolDefinition } from "@/config/tools.config";

export const FUN_COGNITIVE_VISION_TOOLS: ToolDefinition[] = [
  // VISION TESTS (3 new + Color Blind Test already registered)
  {
    slug: "eye-sharpness-test",
    name: "Eye Sharpness Test",
    shortDescription: "Snellen Tumbling-E directional rows testing arm's-length clarity",
    description:
      "Test visual clarity across 7 shrinking vector Tumbling-E rows for Both Eyes, Left Eye, or Right Eye with an un-scored Practice line and weighted scoring. For fun and awareness only, not a medical diagnosis.",
    category: "health",
    icon: "🦅",
    color: "pink",
    keywords: ["eye sharpness test", "snellen chart", "visual acuity", "tumbling e"],
    component: () => import("@/components/tools/EyeSharpnessTest"),
    howItWorks: [
      "Starts with a large un-scored Practice Tumbling-E optotype.",
      "Randomizes 4 directional orientations via Web Crypto RNG across 7 gradually shrinking lines (6/60 down to 6/6).",
      "Includes an honest 'Can't Tell Clearly' button and weighted clarity scoring.",
    ],
    formula: {
      title: "Weighted Acuity Score",
      expression: "Clarity (%) = (Earned Row Weights ÷ Total Weights) × 100",
    },
    faqs: [
      {
        question: "Is this a medical vision exam?",
        answer: "No — For fun and awareness only, not a medical diagnosis. Viewing distance, screen PPI, and glasses alter apparent size.",
      },
      {
        question: "Why use Tumbling-E instead of static alphabet letters?",
        answer: "Memorizing 'E F P T O Z' ruins repeat checks — rotating a symmetric vector 'E' forces true detail orientation reading every round.",
      },
      {
        question: "Are my results stored privately?",
        answer: "Yes — everything stays strictly inside your browser's localStorage.",
      },
    ],
    relatedSlugs: ["color-blind-test", "astigmatism-test", "blind-spot-test"],
  },
  {
    slug: "astigmatism-test",
    name: "Astigmatism Test",
    shortDescription: "12-spoke radial dial checking Left & Right meridian sharpness uniformity",
    description:
      "Inspect a crisp 12-spoke vector sunburst dial one eye at a time to check whether all meridians appear equally sharp and dark. For fun and awareness only, not a medical diagnosis.",
    category: "health",
    icon: "🧭",
    color: "pink",
    keywords: ["astigmatism test", "radial clock dial", "eye axis check", "vision awareness"],
    component: () => import("@/components/tools/AstigmatismTest"),
    howItWorks: [
      "Opens with an un-scored cross-line baseline practice check.",
      "Guides independent Left Eye and Right Eye observations on an accurate 15°-step 12-spoke vector dial.",
      "Calculates symmetry percentages directly from your honest eye observations.",
    ],
    formula: {
      title: "Meridian Symmetry Index",
      expression: "Symmetry (%) = (Left Eye Index + Right Eye Index) ÷ 2",
    },
    faqs: [
      {
        question: "Why might one clock spoke look darker than others?",
        answer: "With corneal or lens astigmatism, perpendicular meridians focus slightly differently — causing spokes along one angle to look sharper.",
      },
      {
        question: "Is this a medical diagnosis?",
        answer: "No — For fun and awareness only, not a medical diagnosis. Only an optometrist can measure cylindrical diopters.",
      },
      {
        question: "Should I wear my glasses during the check?",
        answer: "If you normally wear glasses at screen distance, keeping them on checks how balanced your current lens correction feels.",
      },
    ],
    relatedSlugs: ["eye-sharpness-test", "color-blind-test", "blind-spot-test"],
  },
  {
    slug: "blind-spot-test",
    name: "Blind Spot Test",
    shortDescription: "Interactive Mariotte optic disc explorer calculating visual angle degrees",
    description:
      "Discover the natural physiological blind spot in both your Left Eye and Right Eye with a calibrated fixation star and smooth lateral excursion angle meter. For fun and awareness only, not a medical diagnosis.",
    category: "health",
    icon: "👀",
    color: "pink",
    keywords: ["blind spot test", "optic disc", "mariotte blind spot", "peripheral vision"],
    component: () => import("@/components/tools/BlindSpotTest"),
    howItWorks: [
      "Calibrates lateral angular conversion from your approximate screen viewing distance (30–65 cm).",
      "Tracks when a peripheral dot vanishes into the natural optic nerve head (~12°–18° temporally) while you hold fixation steady on ★.",
      "Repeats cleanly for both eyes with trigonometry angle feedback.",
    ],
    formula: {
      title: "Visual Angle Trigonometry",
      expression: "Angle (θ°) = arctan(Lateral Displacement cm ÷ Viewing Distance cm)",
    },
    faqs: [
      {
        question: "Is having a blind spot dangerous or abnormal?",
        answer: "No! Every healthy human eye has a physiological blind spot where the optic nerve exits the retina — your brain automatically fills it in seamlessly.",
      },
      {
        question: "Why didn't the dot vanish when I tried?",
        answer: "Moving your eye toward the dot resets it back onto sharp photoreceptors — keep staring fixedly at ★ without peeking!",
      },
      {
        question: "Is this medical testing?",
        answer: "For fun and awareness only, not a medical diagnosis.",
      },
    ],
    relatedSlugs: ["eye-sharpness-test", "astigmatism-test", "color-blind-test"],
  },

  // BRAIN AND MEMORY TESTS (5)
  {
    slug: "sequence-memory-test",
    name: "Sequence Memory Test",
    shortDescription: "Expanding 3×3 to 4×4 glowing pattern recall challenge with surprise rounds",
    description:
      "Remember increasingly long flashing tile patterns — starting with a 2-step Practice sequence, expanding into a 4×4 grid at Level 6, and scoring level + tap-tempo precision.",
    category: "games",
    icon: "🧩",
    color: "lavender",
    keywords: ["sequence memory test", "pattern memory", "brain test", "working memory"],
    component: () => import("@/components/tools/SequenceMemoryTest"),
    howItWorks: [
      "Begins with a 2-step Practice sequence before progressive scored rounds.",
      "Draws randomized squares via Web Crypto RNG (`cryptoRandomInt`) and speeds up gently as levels rise.",
      "Expands cleanly from 3×3 to a 4×4 matrix at Level 6+.",
    ],
    formula: {
      title: "Sequence Precision Score",
      expression: "Points = (Max Level × 100) + Speed Tempo Bonus + Golden Round Bonuses",
    },
    faqs: [
      {
        question: "How is Sequence Memory scored?",
        answer: "Points combine highest level completed cleanly (×100), average tap tempo bonus, and any Golden Surprise rounds.",
      },
      {
        question: "Can sound effects be turned on?",
        answer: "Yes — optional musical tones stay strictly off by default and toggle cleanly in the top bar.",
      },
      {
        question: "Are personal bests saved locally?",
        answer: "Yes — your real local scores and unlocked badges persist solely in your browser's localStorage.",
      },
    ],
    relatedSlugs: ["chimp-test", "number-memory-test", "simon-says"],
  },
  {
    slug: "number-memory-test",
    name: "Number Memory Test",
    shortDescription: "Progressive Web Crypto digit-span test vs Miller's 7±2 benchmark",
    description:
      "Test your short-term working memory span by recalling steadily longer crypto-random numbers before the fade bar finishes, starting from a 2-digit Practice warm-up.",
    category: "games",
    icon: "🔢",
    color: "lavender",
    keywords: ["number memory test", "digit span", "short term memory", "millers law"],
    component: () => import("@/components/tools/NumberMemoryTest"),
    howItWorks: [
      "Starts with a 2-digit Practice string before escalating smoothly from 3 digits upward.",
      "Displays crypto-random digits on an adaptive view timer proportional to length.",
      "Compares your real span against Miller's classic 7±2 reference distribution.",
    ],
    formula: {
      title: "Adaptive Display Window",
      expression: "Peek Time = 950 ms + (Digit Count × 360 ms)",
    },
    faqs: [
      {
        question: "What is considered a strong score on Number Memory?",
        answer: "Typical adults recall 6–8 digits cleanly; chunking in groups of 3–4 lets many players push 9–12+.",
      },
      {
        question: "Are the numbers pre-generated or fixed?",
        answer: "Generated fresh every single level via Web Crypto `getRandomValues()`.",
      },
      {
        question: "Does it save my real high score?",
        answer: "Yes — real personal digit records stay strictly in your own browser storage.",
      },
    ],
    relatedSlugs: ["sequence-memory-test", "chimp-test", "memory-card-match"],
  },
  {
    slug: "chimp-test",
    name: "Chimp Test",
    shortDescription: "Masking spatial number grid inspired by iconic working-memory research",
    description:
      "Memorize scattered tile locations across a 5×4 spatial board before numbers mask out the moment you tap #1 — starting with a 3-tile Practice round and adaptive strikes.",
    category: "games",
    icon: "🐒",
    color: "lavender",
    keywords: ["chimp test", "spatial memory", "working memory game", "ayumu memory"],
    component: () => import("@/components/tools/ChimpTest"),
    howItWorks: [
      "Practice 3-number board runs first so you experience the post-#1 mask drop.",
      "Deals randomized spatial coordinates across 20 grid slots via cryptoShuffle.",
      "Masks remaining tiles after tapping 1 and advances board count up cleanly with 3 lives.",
    ],
    formula: {
      title: "Spatial Working Span",
      expression: "Score = Maximum Number Count Cleared Blindly (4..14 Tiles)",
    },
    faqs: [
      {
        question: "Why do all numbers hide immediately after tapping 1?",
        answer: "True spatial iconic memory tests whether you captured the full coordinate layout before beginning motor taps.",
      },
      {
        question: "Do mistakes end the whole game immediately?",
        answer: "You get 3 strikes across the run so a single accidental mis-tap doesn't erase an otherwise great climb.",
      },
      {
        question: "Works smoothly on mobile phones?",
        answer: "Yes — the 5×4 square clay grid fits comfortably on mobile thumbs as well as desktop cursors.",
      },
    ],
    relatedSlugs: ["sequence-memory-test", "number-memory-test", "memory-card-match"],
  },
  {
    slug: "stroop-test",
    name: "Stroop Test",
    shortDescription: "Tap the ink color (not the word) & measure your Stroop interference delta",
    description:
      "Measure executive cognitive control across 12 crypto-shuffled Congruent & Incongruent trials using performance.now() timing and real Stroop Effect millisecond calculations.",
    category: "games",
    icon: "🎨",
    color: "lavender",
    keywords: ["stroop test", "color word interference", "executive function", "attention test"],
    component: () => import("@/components/tools/StroopTest"),
    howItWorks: [
      "Complete 2 Practice prompts before 12 scored color–word interference trials.",
      "Times each tap in milliseconds and tracks Accuracy alongside separate Congruent vs Incongruent speed means.",
      "Computes your genuine Stroop Interference Cost (ms delta) transparently.",
    ],
    formula: {
      title: "Stroop Interference Cost",
      expression: "Stroop Effect (ms) = Incongruent Mean ms − Congruent Mean ms",
    },
    faqs: [
      {
        question: "What causes the Stroop slowdown?",
        answer: "Our brains read written words automatically faster than processing ink hue, creating measurable neural conflict when both disagree.",
      },
      {
        question: "Can button positions shift during surprise twists?",
        answer: "If surprises are enabled, an announced button shuffle occasionally tests pure color-to-text mapping without spatial muscle memory.",
      },
      {
        question: "Are pre-clicks or rigged delays added?",
        answer: "Never — reaction latency is pure `performance.now()` delta from stimulus display to button press.",
      },
    ],
    relatedSlugs: ["reaction-time-test", "mental-math-test", "time-perception-test"],
  },
  {
    slug: "mental-math-test",
    name: "Mental Math Test",
    shortDescription: "10-round adaptive numerical fluency test with timing & streak twists",
    description:
      "Solve 10 procedurally generated equations spanning +, −, ×, ÷, and mystery-operand algebra that adapt upward on streaks — timed fairly with real accuracy + speed breakdown.",
    category: "games",
    icon: "🧮",
    color: "lavender",
    keywords: ["mental math test", "adaptive math", "cognitive arithmetic", "math quiz"],
    component: () => import("@/components/tools/MentalMathTest"),
    howItWorks: [
      "Begins with 1 Practice warm-up question before launching 10 adaptive scored rounds.",
      "Streaks advance difficulty cleanly from basic sums into integer division and missing-number puzzles.",
      "Combines 70% accuracy base, response speed bonus, and announced Golden Bonus twists.",
    ],
    formula: {
      title: "Adaptive Numeracy Score",
      expression: "Score = (Correct ÷ 10 × 70) + Avg Speed Bonus (0..30) + Twist Bonuses",
    },
    faqs: [
      {
        question: "Are the math questions fixed in a static list?",
        answer: "No — every equation is generated procedurally so no two 10-question sets repeat.",
      },
      {
        question: "How is speed weighted vs accuracy?",
        answer: "Accuracy carries 70% of the base score so rushing blindly never beats real precision.",
      },
      {
        question: "How is this different from Math Speed Challenge?",
        answer: "Math Speed Challenge is a frantic 30-second countdown, whereas Mental Math Test evaluates a focused 10-question adaptive set with Practice & ScoreEngine reporting.",
      },
    ],
    relatedSlugs: ["math-speed-challenge", "stroop-test", "number-memory-test"],
  },

  // FUN PERCEPTION TESTS (2)
  {
    slug: "time-perception-test",
    name: "Time Perception Test",
    shortDescription: "Stop the blindfolded clock at exactly 10.000 seconds with ms precision",
    description:
      "Hold internal rhythm cleanly after the display hides at 2.0 seconds and stop as close to 10.000s as possible across 3 rounds — backed by performance.now() accuracy & clock drift analysis.",
    category: "games",
    icon: "⏱️",
    color: "lavender",
    keywords: ["time perception test", "10 second stop", "internal clock", "time sense game"],
    component: () => import("@/components/tools/TimePerceptionTest"),
    howItWorks: [
      "Practice stopping blindfolded at 3.0 seconds first (display fades after 1.0s).",
      "On 3 scored rounds targeting 10.000 seconds, the clock hides after 2.0s (or 1.2s during Surprise Early Curtain!).",
      "Computes mean error in milliseconds and reveals if your brain clock tends fast or slow.",
    ],
    formula: {
      title: "Temporal Accuracy Index",
      expression: "Accuracy (%) = 100 − (Mean |Actual ms − 10,000 ms| ÷ 100 ms)",
    },
    faqs: [
      {
        question: "How is elapsed time measured cleanly?",
        answer: "Pure high-resolution `performance.now()` timestamps measure the exact duration between Start and Stop.",
      },
      {
        question: "What does 'Runs Fast (Stops Early)' mean?",
        answer: "If you stop around 8.5s thinking 10s passed, your subjective internal tempo is ticking slightly faster than wall time.",
      },
      {
        question: "Is anything rigged by surprise twists?",
        answer: "Surprise Early Curtain only fades the visual preview at 1.2s instead of 2.0s — the 10.000s stopwatch remains 100% honest.",
      },
    ],
    relatedSlugs: ["reaction-time-test", "optical-illusion-test", "stopwatch"],
  },
  {
    slug: "optical-illusion-test",
    name: "Optical Illusion Test",
    shortDescription: "Measure how strongly 5 classic illusions bend your visual calibration",
    description:
      "Match interactive sliders on Müller-Lyer arrows, Ebbinghaus rings, Ponzo rails, Horizontal-Vertical T, and Luminance Contrast — then overlay true geometry rulers to catch your own brain!",
    category: "games",
    icon: "🌀",
    color: "lavender",
    keywords: ["optical illusion test", "muller lyer", "ebbinghaus", "perception test"],
    component: () => import("@/components/tools/OpticalIllusionTest"),
    howItWorks: [
      "Starts with a clear Practice alignment bar so you verify baseline matching accuracy.",
      "Presents 5 live interactive SVG illusions with smooth slider calibration.",
      "Reveals green dashed ruler overlays immediately after locking your guess to show exact pixel offset.",
    ],
    formula: {
      title: "Perceptual Accuracy Score",
      expression: "Score (%) = 100 − Mean(|User Value − Target Value| ÷ Target Value × 100)",
    },
    faqs: [
      {
        question: "Why does even knowing an illusion rarely eliminate it?",
        answer: "Early visual cortex areas automatically process depth, shadow, and surrounding scale cues before conscious logic kicks in!",
      },
      {
        question: "Are sliders pre-set unfairly?",
        answer: "Starting slider positions randomize slightly above or below true equality each time via Web Crypto.",
      },
      {
        question: "Is there a Practice round?",
        answer: "Yes — you match two plain horizontal bars first to verify baseline calibration.",
      },
    ],
    relatedSlugs: ["time-perception-test", "color-blind-test", "blind-spot-test"],
  },
];
