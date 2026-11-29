import type { BadgeConfig, GameConfig, ScoreTierConfig } from "@/config/game-types";

export function makeTierMessages(
  prefix: string,
  items: [
    string, string, string, string, string,
    string, string, string, string, string,
    string, string, string, string, string,
  ]
): string[] {
  return items.map((s) => `${prefix ? `${prefix} ` : ""}${s}`);
}

export function buildVisionTierSet(
  strongTitle: [string, string, string],
  midTitle: [string, string, string],
  careTitle: [string, string, string]
): ScoreTierConfig[] {
  return [
    {
      id: "sharp-clear",
      label: strongTitle[0],
      minScore: 85,
      maxScore: 100,
      companionEmoji: strongTitle[1],
      companionName: strongTitle[2],
      funFact: "Good screen viewing distance (~45–60 cm) and crisp lighting help retinal contrast receptors work at peak comfort.",
      messages: makeTierMessages("", [
        "Razor-crisp visual awareness score! Small details popped cleanly for you.",
        "Spotless screen reading! Both eyes tracked fine lines smoothly.",
        "Crystal clarity! No noticeable blur or axis pull detected here.",
        "Eagle-sharp session — even high-detail smaller rows stayed clear.",
        "Effortless precision! Take a quick 20-20-20 screen blink break anytime.",
        "Clear across the board — clean focus and steady viewing angle.",
        "High-definition awareness score unlocked smoothly!",
        "Steady retinal lock — fine optical contrasts looked crisp to your eyes.",
        "Brilliant eye check! Zero struggle on fine contours.",
        "Top-tier clarity! Notice how natural room lighting helps avoid glare.",
        "Sharp, confident responses from large lines down to tiny details.",
        "Clear horizon focus! Keep screens clean and properly bright for comfort.",
        "Falcon precision across today's awareness check!",
        "Smooth visual stability — remember this is fun awareness, not a clinical exam.",
        "Impressive clarity score saved strictly inside your browser!",
      ]),
    },
    {
      id: "moderate-clarity",
      label: midTitle[0],
      minScore: 55,
      maxScore: 84,
      companionEmoji: midTitle[1],
      companionName: midTitle[2],
      funFact: "Eye fatigue, dry eyes after long screen hours, or glare on glossy monitors commonly reduce screen sharpness temporarily.",
      messages: makeTierMessages("", [
        "Mostly clear with slight softness at finer scales — try resting your eyes for 20 seconds!",
        "Solid mid-range awareness score! Notice whether glasses/cleaning helps too.",
        "Interesting variation on smaller details — lighting glare often blurs crisp edges.",
        "Helpful check! Viewing from an arm's length away helps stabilize focus.",
        "Good awareness snapshot — compare left vs. right eye separately for curiosity!",
        "Respectable readability! Remember screen PPI varies widely across devices.",
        "Helpful clue surfaced — dry tired eyes temporarily dip fine sharpness.",
        "Smooth session! Keep display brightness comfortable for ambient room light.",
        "Balanced result! For true optical power measurements, visit an optometrist.",
        "Neat awareness run — try resting focus on a distant window before rechecking.",
        "Clear large & medium steps with minor fuzziness on tiniest glyphs.",
        "Honest check logged locally! Never squint — comfort first.",
        "Useful daily note! Re-run after wiping phone/laptop smudges for fun comparison.",
        "Solid screening curiosity — purely informational, never a diagnosis.",
        "Helpful eye-check insight recorded safely inside your browser!",
      ]),
    },
    {
      id: "gentle-review",
      label: careTitle[0],
      minScore: 0,
      maxScore: 54,
      companionEmoji: careTitle[1],
      companionName: careTitle[2],
      funFact: "Screen distance, missing glasses, high screen zoom, or tired focus can lower visual test scores — professional refraction exams measure true diopters.",
      messages: makeTierMessages("", [
        "Noticeable blur or axis pull appeared — if you weren't wearing glasses, try again with them on!",
        "Helpful awareness moment! Consider booking a routine eye checkup if small text often blurs.",
        "Valuable clue to inspect — glossy glare or too-close screen distance affects crispness.",
        "Honest responses matter most! Rest tired eyes and try under clean natural light.",
        "Reminder: digital screens are for curiosity & awareness only, not a medical diagnosis.",
        "Good self-check! Sharing subtle focus changes with an optometrist is always smart.",
        "Calm completion — notice which eye felt clearer when covering one at a time.",
        "Useful personal checkpoint saved only inside this device's localStorage.",
        "Clean try! Zoomed-out tiny display scales also challenge laptop resolutions.",
        "Zero pressure — blinking regularly lubricates your tear film cleanly.",
        "Helpful observation! Notice whether lines appeared darker in one direction.",
        "Curiosity pays off! Even mild astigmatism changes how diagonal spokes look.",
        "Completed honestly without guessing — the healthiest habit for vision awareness.",
        "Great reminder to apply the 20-20-20 rule: every 20 mins, look 20 ft away for 20 secs.",
        "Warm wrap-up! Keep this awareness check purely informational.",
      ]),
    },
  ];
}

export function getPhase2GamesConfig(sharedBadges: BadgeConfig[]): Record<
  | "eye-sharpness-test"
  | "astigmatism-test"
  | "blind-spot-test"
  | "sequence-memory-test"
  | "number-memory-test"
  | "chimp-test"
  | "stroop-test"
  | "mental-math-test"
  | "time-perception-test"
  | "optical-illusion-test",
  GameConfig
> {
  const HEALTH_NOTE = "For fun and awareness only, not a medical diagnosis.";
  const PRIVACY = "Scores, attempts, and badges stay strictly inside your browser's localStorage — nothing is uploaded.";

  return {
    "eye-sharpness-test": {
      id: "eye-sharpness-test",
      name: "Eye Sharpness Test",
      isHealthRelated: true,
      disclaimer: `${HEALTH_NOTE} Screen size, pixel density, and viewing distance change apparent letter size.`,
      privacyNote: PRIVACY,
      rules: [
        "Sit comfortably at ~50 cm (arm's length) and test Both Eyes, Left Eye, or Right Eye.",
        "Complete the large Practice Tumbling-E first so you know how directional taps work.",
        "Identify which way the shrunk E opens (Up, Down, Left, Right) across 7 narrowing acuity rows, or tap Can't Tell Clearly.",
      ],
      practiceDescription: "Tap the direction the big Practice 'E' opens toward before scaled acuity rows begin.",
      howWeCalculateScore: {
        formula: "Acuity Score (%) = Weighted Row Mastery ÷ Total Weight × 100  |  Snellen Approx Tier",
        details: [
          "Uses a clean Tumbling-E directional optotype randomized via Web Crypto ShuffleBag across 4 orientations so memorization cannot skew scores.",
          "Progresses across 7 gradually shrinking angular steps (48px down to 10px SVGs) paired with an honest 'Can't Tell' option.",
          "Estimates an approximate digital Snellen-style clarity label alongside real accuracy percentage — informational only.",
        ],
      },
      scoreUnit: "%",
      higherIsBetter: true,
      dailyChallenges: [
        "Pass all 7 shrinking Tumbling-E levels cleanly",
        "Compare Left Eye vs Right Eye clarity at arm's length",
        "Complete the full eye check with zero rushed mistakes",
      ],
      surpriseEvents: [
        { id: "sharp-aura", title: "20/20 Horizon Focus Bonus", notice: "✨ Surprise! Crisp contrast spotlight activated for this row — true accuracy applies!", emoji: "🦅", rarity: "common", chancePercent: 20 },
        { id: "rare-eagle-aurora", title: "1-in-20 Falcon Optics Burst", notice: "🌌 Rare Hidden Event! Celestial clarity theme unlocked upon finishing!", emoji: "🌌", rarity: "rare", chancePercent: 5 },
      ],
      badges: [...sharedBadges, { id: "snellen-pro", title: "Crisp Horizon", description: "Reached 100% acuity readability on the Eye Sharpness check.", emoji: "🦅" }],
      scoreTiers: buildVisionTierSet(
        ["Crisp Clarity (85%–100%)", "🦅", "Falcon Sharpness"],
        ["Moderate Clarity (55%–84%)", "🦊", "Horizon Scanner"],
        ["Soft Detail (<55%)", "🦉", "Gentle Focus"]
      ),
    },

    "astigmatism-test": {
      id: "astigmatism-test",
      name: "Astigmatism Test (Radial Clock Dial)",
      isHealthRelated: true,
      disclaimer: `${HEALTH_NOTE} LCD sub-pixel grids and viewing angles can cause minor directional shimmer.`,
      privacyNote: PRIVACY,
      rules: [
        "Test Left Eye then Right Eye separately at comfortable viewing distance (~50 cm, with glasses if worn).",
        "First complete the Practice Contrast Check so you know how dark uniform lines look.",
        "On the 12-spoke Astigmatism Sunburst Dial, report truthfully whether all spokes appear equally sharp & dark or if certain clock angles look thicker/darker.",
      ],
      practiceDescription: "Practice check: confirm crisp dark vertical & horizontal bar equality before inspecting the 12-spoke dial.",
      howWeCalculateScore: {
        formula: "Meridian Uniformity Score = ((Left Score + Right Score) ÷ 2)  |  Uniform = 100%, Slight = 65%, Clear Pull = 35%",
        details: [
          "Draws 12 vector meridians spaced every 15° (12-o'clock through 6-o'clock) with uniform stroke width.",
          "Astigmatism causes focal curvature differences along perpendicular meridians, making one spoke axis look crisper or darker while orthogonal spokes appear slightly blurred.",
          "Combines Left and Right eye symmetry observations strictly from your selected feedback without guesswork.",
        ],
      },
      scoreUnit: "%",
      higherIsBetter: true,
      dailyChallenges: [
        "Complete both Left Eye and Right Eye dial inspections honestly",
        "Keep viewing posture upright (level horizon) for zero tilt distortion",
        "Save your first eye-symmetry baseline locally",
      ],
      surpriseEvents: [
        { id: "dial-rotate-check", title: "Precision Meridian Highlight", notice: "🧭 Surprise Tip: Hold posture level — zero artificial warping!", emoji: "🧭", rarity: "common", chancePercent: 20 },
        { id: "rare-prism-dial", title: "1-in-20 Optic Dial Star", notice: "🌌 Rare Hidden Event! Dual-eye harmony aura activated!", emoji: "🌌", rarity: "rare", chancePercent: 5 },
      ],
      badges: [...sharedBadges, { id: "dial-balanced", title: "Symmetric Sight", description: "Completed both Left & Right eye radial dial inspections cleanly.", emoji: "⚖️" }],
      scoreTiers: buildVisionTierSet(
        ["Uniform Meridians (85%–100%)", "☀️", "Sunburst Symmetry"],
        ["Mild Axis Shift Noted (55%–84%)", "🌅", "Angle Observer"],
        ["Clear Axis Pull Noted (<55%)", "🔭", "Curvature Spotter"]
      ),
    },

    "blind-spot-test": {
      id: "blind-spot-test",
      name: "Blind Spot Test",
      isHealthRelated: true,
      disclaimer: `${HEALTH_NOTE} Finding your natural Mariotte blind spot is completely normal — every human eye has one where the optic nerve leaves the retina.`,
      privacyNote: PRIVACY,
      rules: [
        "Every healthy eye has a natural physiological blind spot (~12°–17° temporally from center) where photoreceptors don't sit over the optic nerve.",
        "Practice tracking the target first, then cover your LEFT eye and stare fixedly at the ★ marker while gliding the target smoothly outward to the RIGHT.",
        "Tap 'Target Vanished!' the exact instant your peripheral sight loses the dot, then repeat for your Left Eye!",
      ],
      practiceDescription: "Practice keeping eyes locked smoothly on a fixed star while watching a peripheral orb move without chasing it.",
      howWeCalculateScore: {
        formula: "Blind Spot Calibration Score = Proximity of your detected angle to typical 12°–18° optic disc range",
        details: [
          "Uses smooth horizontal excursion across Left and Right temporal tracks calibrated via user viewing distance slider (35–65 cm).",
          "Computes visual angle `arctan(pixelDistanceCm ÷ viewingDistanceCm)` cleanly in degrees.",
          "Finding your blind spot between 11° and 19° demonstrates healthy fixation & fascinating peripheral brain fill-in!",
        ],
      },
      scoreUnit: "%",
      higherIsBetter: true,
      dailyChallenges: [
        "Locate your natural blind spot smoothly with your Right Eye",
        "Verify symmetry by locating both Left & Right blind spots",
        "Hold steady fixation without peeking directly at the moving dot",
      ],
      surpriseEvents: [
        { id: "brain-fill-twist", title: "Neural Fill-In Color Flash", notice: "🧠 Surprise Experiment: Watch your brain paint background color over the missing dot!", emoji: "🧠", rarity: "uncommon", chancePercent: 25 },
        { id: "rare-optic-star", title: "1-in-20 Optic Nerve Explorer", notice: "🌌 Rare Hidden Event! Unlocked cosmic fixation glow!", emoji: "🌌", rarity: "rare", chancePercent: 5 },
      ],
      badges: [...sharedBadges, { id: "blindspot-mapped", title: "Optic Explorer", description: "Successfully detected your natural blind spot on both eyes!", emoji: "🧭" }],
      scoreTiers: [
        {
          id: "blindspot-bullseye",
          label: "Classic 12°–18° Match (85%–100%)",
          minScore: 85,
          maxScore: 100,
          companionEmoji: "🧠",
          companionName: "Optic Mapper",
          funFact: "Your brain constantly invents seamless background texture over your blind spot every waking second — you normally never notice a hole in your vision!",
          messages: makeTierMessages("", [
            "Spot-on Mariotte blind spot discovery! Right in the anatomical ~15° sweet spot!",
            "Steady fixation discipline — zero peeking gave a textbook visual angle!",
            "Wild to witness your brain erase a solid dot cleanly in thin air, right?",
            "Mapped both temporal optic exits cleanly like a vision-science lab!",
            "Crisp steady gaze unlocked an accurate peripheral angle measurement.",
            "Amazing neural trick witnessed firsthand! Both eyes carry zero receptors at the optic nerve head.",
            "Spotless eye discipline! Moving slowly near 15° always hits that vanishing zone.",
            "Textbook optic disc angle calculated directly from your viewing distance!",
            "Great sensory awareness run! Notice how your brain fills white right across the spot.",
            "Locked fixation! Most people accidentally glance sideways and miss it first try.",
            "Super accurate calibration — try slightly closer/farther to watch the pixel spot shift!",
            "Fascinating biology check complete — purely educational & fun!",
            "Pure perceptual magic verified cleanly with real trigonometry!",
            "Crystal steady gaze! Your visual cortex is an incredible photo editor.",
            "Top Optic Explorer score saved cleanly inside your browser!",
          ]),
        },
        ...buildVisionTierSet(
          ["Mapped (~85%)", "🧭", "Steady Gaze"],
          ["Partial Lock (55%–84%)", "👀", "Peripheral Spotter"],
          ["Shifted Angle (<55%)", "🦉", "Practice Gazers"]
        ).slice(1),
      ],
    },

    "sequence-memory-test": {
      id: "sequence-memory-test",
      name: "Sequence Memory Test",
      isHealthRelated: false,
      disclaimer: "Cognitive memory challenge for fun & focus training.",
      privacyNote: PRIVACY,
      rules: [
        "Complete the quick 2-tile Practice sequence first.",
        "Watch which glowing clay tiles light up across the grid, then tap them back in exact order.",
        "Each round adds one more step; grid expands to 4×4 from Level 6 onward!",
      ],
      practiceDescription: "Watch 2 highlighted squares flash cleanly, then tap them in the same order.",
      howWeCalculateScore: {
        formula: "Max Level Reached × 100  +  Speed Precision Bonus (based on reaction tempo)",
        details: [
          "Every round draws step coordinates from Web Crypto RNG (`cryptoRandomInt`) avoiding immediate awkward loops.",
          "Level 1–5 uses a 3×3 board; Level 6+ expands dynamically to a 4×4 board (adaptive scaling).",
          "Records highest cleanly completed sequence length alongside response tempo.",
        ],
      },
      scoreUnit: "pts",
      higherIsBetter: true,
      dailyChallenges: [
        "Reach Level 6 to unlock the expanded 4×4 memory grid",
        "Complete Level 4+ without a single hesitation",
        "Clear a Surprise Golden Bonus sequence cleanly",
      ],
      surpriseEvents: [
        { id: "golden-tile-seq", title: "Golden Echo Sequence (+50 Bonus Pts)", notice: "✨ Surprise Golden Round! Complete this sequence cleanly for +50 bonus points!", emoji: "⚡", rarity: "common", chancePercent: 25 },
        { id: "rare-nebula-seq", title: "1-in-20 Cosmic Memory Spark", notice: "🌌 Rare Hidden Event! Nebula Aura active on this round!", emoji: "🌌", rarity: "rare", chancePercent: 5 },
      ],
      badges: [...sharedBadges, { id: "seq-master-7", title: "Echo Master", description: "Completed Level 7+ in Sequence Memory Test.", emoji: "🧩" }],
      scoreTiers: [
        {
          id: "seq-elite",
          label: "Grand Echo (700+ pts / Level 7+)",
          minScore: 700,
          maxScore: 99999,
          companionEmoji: "🐘",
          companionName: "Elephant Recall",
          funFact: "Chunking spatial grids into quick geometric paths lets working memory track 8–12 moves far easier than isolated spots!",
          messages: makeTierMessages("", [
            "Phenomenal spatial recall! Your eyes sketched geometric paths automatically.",
            "7+ levels deep on an expanding 4×4 grid — razor-sharp working memory!",
            "Photographic sequence rhythm! Not even faster tempo tripped you up.",
            "Elephant-memory mode unlocked cleanly!",
            "Crisp sequential tracking under pressure — stellar focus!",
            "Your short-term visual buffer barely broke a sweat!",
            "Wait—did you actually trace constellations in your head?!",
            "Champion sequence streak! Ready for Chimp Test next!",
            "Lightning-clean replay across every flashing square.",
            "Master pattern weaver — flawless focus rhythm!",
            "Deep mental focus! Few sessions push gracefully deep into the 4×4 stage.",
            "You turned random flashes into effortless choreography.",
            "Top-tier spatial recall logged cleanly to your local scores!",
            "Unshakable pattern memory — try beating your personal best tomorrow!",
            "Brilliant spatial performance — your neural scratchpad is gleaming!",
          ]),
        },
        ...buildVisionTierSet(
          ["850+", "🐘", "Unused"],
          ["Solid Recall (400–699 pts)", "🦊", "Pattern Tracer"],
          ["Warm-Up Run (<400 pts)", "🐣", "Memory Starter"]
        ).slice(1),
      ],
    },

    "number-memory-test": {
      id: "number-memory-test",
      name: "Number Memory Test",
      isHealthRelated: false,
      disclaimer: "Working memory benchmark for fun and self-improvement.",
      privacyNote: PRIVACY,
      rules: [
        "Try the 2-digit Practice Number first to see the fade progress bar.",
        "Memorize the randomly generated multi-digit number before the timer bar runs out, then type it back exactly.",
        "Each level adds 1 extra digit cleanly (adaptive length).",
      ],
      practiceDescription: "Watch a quick 2-digit practice number fade, type it back, and begin your real span.",
      howWeCalculateScore: {
        formula: "Max Digits Recalled (plus Bonus Points)  |  Miller's Law Human Average ≈ 7±2 digits",
        details: [
          "Every digit string is generated uniformly via Web Crypto (`cryptoRandomInt(0,9)`) with zero leading-pattern biases.",
          "Viewing window scales adaptively (`900 ms + digits × 340 ms`) so 10-digit strings give realistic inspection windows.",
          "Your real span score equals the highest digit count typed back accurately.",
        ],
      },
      scoreUnit: "digits",
      higherIsBetter: true,
      dailyChallenges: [
        "Reach 7+ digits (Miller's classic working-memory benchmark)",
        "Clear 5 levels cleanly before missing a digit",
        "Try chunking 8+ digits in triples (like phone numbers)!",
      ],
      surpriseEvents: [
        { id: "golden-digit-boost", title: "Golden Bonus Span (+0.4s Extra Peek)", notice: "✨ Surprise Gift! Golden Calm gives a slightly longer peek this round!", emoji: "🌟", rarity: "common", chancePercent: 22 },
        { id: "rare-matrix-digits", title: "1-in-20 Quantum Span Aura", notice: "🌌 Rare Hidden Event! You caught a Cosmic Digit wave!", emoji: "🌌", rarity: "rare", chancePercent: 5 },
      ],
      badges: [...sharedBadges, { id: "digit-span-8", title: "Phonebook Brain", description: "Recalled an 8-digit or longer number accurately.", emoji: "🔢" }],
      scoreTiers: [
        {
          id: "digits-elite",
          label: "Human Vault (8+ Digits)",
          minScore: 8,
          maxScore: 40,
          companionEmoji: "🐬",
          companionName: "Sonar Memory",
          funFact: "George Miller's famous 1956 paper found typical human short-term digit span hovers near 7 ± 2 chunks — beating 8+ means you're actively chunking!",
          messages: makeTierMessages("", [
            "Human calculator buffer! Holding 8+ crypto-random digits is seriously sharp.",
            "Above Miller's classic 7±2 span — crisp chunking technique!",
            "Zero mix-ups even as digits stretched wide across the card!",
            "Laser-locked numeral recall — phone numbers stand no chance against you.",
            "Stellar working memory! Did you group them in pairs or triplets?",
            "Calm under the ticking fade bar — impressive digit precision!",
            "Top-shelf cognitive recall verified cleanly.",
            "Not a single transposed digit! Clean mental echo!",
            "Memory vault unlocked cleanly — see how close to 11 digits you can push!",
            "Sharp focus stamina across progressively longer strings!",
            "Effortless recall! Every digit clicked right back into place.",
            "Wait — did you sing the digits mentally? Whatever works, it dominated!",
            "True working-memory athlete right here.",
            "Spotless accuracy before hitting your true mental ceiling!",
            "Impressive real digit span saved privately to this browser!",
          ]),
        },
        ...buildVisionTierSet(
          ["8+", "🐬", "Unused"],
          ["Classic Span (5–7 Digits)", "🦊", "Sharp Chunker"],
          ["Warm-Up Span (1–4 Digits)", "🐝", "Quick Recall"]
        ).slice(1),
      ],
    },

    "chimp-test": {
      id: "chimp-test",
      name: "Chimp Test (Spatial Working Memory)",
      isHealthRelated: false,
      disclaimer: "Inspired by Kyoto University Primate Research spatial memory experiments — for fun & focus.",
      privacyNote: PRIVACY,
      rules: [
        "Play a quick 3-tile Practice Grid first.",
        "Numbers `1` through `N` appear briefly across randomized board slots. The moment you tap `1`, remaining tiles mask out!",
        "Tap `2`, `3`, ... `N` in exact ascending order. Three mistakes end the run (or climb up cleanly!).",
      ],
      practiceDescription: "Tap tile 1, then recall where 2 and 3 hid behind the masks!",
      howWeCalculateScore: {
        formula: "Max Tile Count Cleared (4..14)  |  Adaptive Progression (+1 tile on clear, 3 strikes max)",
        details: [
          "Tile positions are dealt uniformly across a 20-cell spatial grid via `cryptoShuffle` every round.",
          "Tiles mask strictly AFTER tapping `#1`, testing authentic iconic & spatial snapshot recall.",
          "3 strikes allow warm recovery without ending an otherwise strong run from a single mis-tap.",
        ],
      },
      scoreUnit: "numbers",
      higherIsBetter: true,
      dailyChallenges: [
        "Clear the 7-number spatial board cleanly",
        "Complete rounds 4 and 5 without using a single strike",
        "Snap your eyes across the whole grid BEFORE tapping tile #1!",
      ],
      surpriseEvents: [
        { id: "chimp-extra-peek", title: "Golden Tile Outline (+0.6s Grace)", notice: "✨ Surprise Twist: Tile #2 glows extra warmly once #1 drops!", emoji: "🍌", rarity: "common", chancePercent: 20 },
        { id: "rare-ayumu-aura", title: "1-in-20 Ayumu Prodigy Aura", notice: "🌌 Rare Hidden Event! Primate Lab Legend glow active!", emoji: "🌌", rarity: "rare", chancePercent: 5 },
      ],
      badges: [...sharedBadges, { id: "chimp-8", title: "Iconic Snapshot", description: "Cleared 8+ hidden spatial numbers in the Chimp Test.", emoji: "🐒" }],
      scoreTiers: [
        {
          id: "chimp-elite",
          label: "Snapshot Legend (8+ Numbers)",
          minScore: 8,
          maxScore: 25,
          companionEmoji: "🐒",
          companionName: "Spatial Savant",
          funFact: "Famous young chimps at Kyoto University could memorize 9 scattered digits in under 400 milliseconds using eidetic visual snapshots!",
          messages: makeTierMessages("", [
            "Whoa! Photographic spatial snapshot right there — Ayumu would be impressed!",
            "8+ hidden coordinates tapped blindly in exact sequence — stunning recall!",
            "Your eyes snapped the entire grid like a shutter before clicking #1!",
            "Elite iconic memory under masking pressure!",
            "Zero panic when tiles turned blank — crisp spatial map!",
            "Lightning visual memory! Few humans climb past 8+ smoothly.",
            "Superhuman spatial buffer activated!",
            "Crisp sequential tapping straight across hidden cards!",
            "Master of spatial coordinates! Try beating your record without losing a strike.",
            "Your brain practically drew connecting laser lines in the air!",
            "Pure visual intelligence shining cleanly!",
            "Incredible precision — every slot remembered accurately!",
            "Snapshot champion! Saved strictly in localStorage.",
            "Brain-gym gold star! That spatial memory is seriously dialed in.",
            "Peak primate-lab agility achieved — bravo!",
          ]),
        },
        ...buildVisionTierSet(
          ["8+", "🐒", "Unused"],
          ["Agile Mind (5–7 Numbers)", "🦊", "Grid Navigator"],
          ["Warm-Up Run (<5 Numbers)", "🐨", "Spatial Rookie"]
        ).slice(1),
      ],
    },

    "stroop-test": {
      id: "stroop-test",
      name: "Stroop Color–Word Interference Test",
      isHealthRelated: false,
      disclaimer: "Classic cognitive executive-attention benchmark for fun and focus training.",
      privacyNote: PRIVACY,
      rules: [
        "Play 2 quick Practice Trials first so you lock onto tapping the INK COLOR (ignoring the written word!).",
        "Complete 12 scored trials randomized via Web Crypto ShuffleBag mixing Congruent (`BLUE` in Blue ink) & Incongruent (`RED` in Green ink) prompts.",
        "Measures accuracy %, overall response time, AND genuine Stroop Interference Cost (`Incongruent ms − Congruent ms`).",
      ],
      practiceDescription: "Ignore what the word spells — tap the button matching the INK COLOR shown!",
      howWeCalculateScore: {
        formula: "Focus Score = Accuracy (%) adjusted cleanly + Real Stroop Effect (Incongruent Avg ms − Congruent Avg ms)",
        details: [
          "Uses high-precision `performance.now()` on every single prompt onset vs button tap.",
          "Computes separate means for Congruent vs Incongruent trials so you see your real mental interference penalty in milliseconds.",
          "Honest mistakes lower accuracy directly without fake smoothing.",
        ],
      },
      scoreUnit: "%",
      higherIsBetter: true,
      dailyChallenges: [
        "Score 100% accuracy across all 12 ink-naming trials",
        "Keep Stroop Interference Cost below 150 ms!",
        "Complete the full 12-trial run under 1.0s average speed",
      ],
      surpriseEvents: [
        { id: "stroop-twist-speed", title: "Reverse Button Shuffle Twist", notice: "🌀 Surprise Twist: Color buttons briefly re-ordered for extra executive control!", emoji: "🌀", rarity: "uncommon", chancePercent: 22 },
        { id: "rare-zen-focus", title: "1-in-20 Executive Flow State", notice: "🌌 Rare Hidden Event! Rainbow Stroop Mastery badge boost active!", emoji: "🌌", rarity: "rare", chancePercent: 5 },
      ],
      badges: [...sharedBadges, { id: "stroop-100", title: "Color Filter", description: "Achieved 100% accuracy in the Stroop Interference Test.", emoji: "🎨" }],
      scoreTiers: [
        {
          id: "stroop-elite",
          label: "Laser Executive (90%–100%)",
          minScore: 90,
          maxScore: 100,
          companionEmoji: "🦎",
          companionName: "Chameleon Focus",
          funFact: "Discovered by John Ridley Stroop in 1935 — humans read words faster automatically than naming colors, creating measurable neural conflict!",
          messages: makeTierMessages("", [
            "Executive attention mastery! Your prefrontal cortex blocked out distracting words cleanly.",
            "Rock-solid focus filter! Seeing 'RED' in blue didn't even flinch you.",
            "Crisp neural inhibition — almost zero Stroop slowdown!",
            "Pure Chameleon precision under trick ink colors!",
            "Brilliant mental discipline! Reading instinct defeated smoothly.",
            "Check out your Congruent vs Incongruent delta below — real cognitive lab data!",
            "Spotless control! Fast AND accurate across all 12 prompts.",
            "Clean filtering! Most brains slip at least once on word-color traps.",
            "Razor-focused impulse control unlocked!",
            "Peak executive clarity — try pushing average tap time under 750 ms next!",
            "You stayed cool even when buttons shifted mid-run!",
            "Master of selective attention — clean win!",
            "Impressive speed + color isolation logged privately in your browser.",
            "Zero distraction traps triggered — solid cognitive reflex!",
            "Top Stroop efficiency earned fair and square!",
          ]),
        },
        ...buildVisionTierSet(
          ["90%+", "🦎", "Unused"],
          ["Solid Control (65%–89%)", "🦊", "Conflict Juggler"],
          ["Word-Trap Caught (<65%)", "🐣", "Focus Trainee"]
        ).slice(1),
      ],
    },

    "mental-math-test": {
      id: "mental-math-test",
      name: "Mental Math Test (Adaptive IQ Sprint)",
      isHealthRelated: false,
      disclaimer: "Adaptive numerical fluency test for fun & brain fitness.",
      privacyNote: PRIVACY,
      rules: [
        "Solve 1 quick Practice equation first.",
        "Complete 10 progressive mental math rounds covering `+`, `−`, `×`, exact `÷`, and missing-number equations.",
        "Difficulty adapts dynamically upward on streaks and eases softly on misses!",
      ],
      practiceDescription: "Solve 1 practice warm-up problem to unlock the 10-question adaptive sprint.",
      howWeCalculateScore: {
        formula: "Mental Score (0–100+) = Accuracy Base (up to 70) + Adaptive Difficulty & Speed Bonus (up to 30+)",
        details: [
          "Every problem is procedurally generated (`cryptoRandomInt` / `generateMathQuestion`) — zero fixed static quiz bank.",
          "Streaks unlock Tier 2/3 arithmetic, clean integer division, and missing-number twists (`7 × ? = 63`).",
          "Response times per question track via `performance.now()` cleanly.",
        ],
      },
      scoreUnit: "pts",
      higherIsBetter: true,
      dailyChallenges: [
        "Score 90+ points across all 10 adaptive problems",
        "Answer at least 5 consecutive equations without error",
        "Solve every question averaging under 3.5 seconds each",
      ],
      surpriseEvents: [
        { id: "double-math-bonus", title: "Golden Bonus Equation (2× Value)", notice: "⚡ Surprise Twist: This equation awards 2× points on accuracy!", emoji: "⚡", rarity: "common", chancePercent: 24 },
        { id: "rare-euler-aura", title: "1-in-20 Euler Spark", notice: "🌌 Rare Hidden Event! Genius calculation wave triggered!", emoji: "🌌", rarity: "rare", chancePercent: 5 },
      ],
      badges: [...sharedBadges, { id: "math-10-10", title: "Human Abacus", description: "Scored 10/10 accurate answers on the Mental Math Test.", emoji: "🧮" }],
      scoreTiers: [
        {
          id: "math-ace",
          label: "Number Virtuoso (85+ pts)",
          minScore: 85,
          maxScore: 150,
          companionEmoji: "🧮",
          companionName: "Quantum Abacus",
          funFact: "Mental calculation engages your parietal cortex (spatial number line) simultaneously with prefrontal working memory!",
          messages: makeTierMessages("", [
            "Human abacus mode! Clean adaptive calculation right through tricky missing numbers.",
            "Lightning arithmetic accuracy! Streak scaling couldn't rattle your math groove.",
            "Clean precision across multiplication, division, and mystery operands!",
            "Srinivasa Ramanujan spirit cheering cleanly for that streak!",
            "Sharp mental fluency — effortless integer crunching!",
            "Super crisp response pace balanced with spot-on accuracy.",
            "Top-shelf quantitative intuition right there!",
            "You handled escalating tiers calmly without losing precision.",
            "Zero calculator needed — pure mental speed & clarity!",
            "Golden bonus equations snapped cleanly on cue!",
            "Smooth problem-solving cadence across all 10 challenges.",
            "Numerical ninja! Every equation locked in fast.",
            "Brilliant balance of speed and correctness logged locally.",
            "High-tier numeracy verified across fresh procedural math!",
            "Champion arithmetic run — see if you can drop avg time below 2.5s next!",
          ]),
        },
        ...buildVisionTierSet(
          ["85+", "🧮", "Unused"],
          ["Sharp Solver (55–84 pts)", "🦊", "Agile Thinker"],
          ["Warm-Up Run (<55 pts)", "✏️", "Math Explorer"]
        ).slice(1),
      ],
    },

    "time-perception-test": {
      id: "time-perception-test",
      name: "Time Perception Test (Exact 10.0s Stop)",
      isHealthRelated: false,
      disclaimer: "Playful internal-clock perception challenge.",
      privacyNote: PRIVACY,
      rules: [
        "Try a quick 3.0s Practice Run first (timer fades out after 1s so you count mentally!).",
        "On the real 3-round test, tap Start, count calmly inside your head (timer hides after 2.0s!), and tap Stop as close to 10.000 seconds as possible.",
        "Accuracy = `max(0, 100 − Mean Error %)` measured strictly with `performance.now()`.",
      ],
      practiceDescription: "Tap Start and stop as close to 3.00 seconds as possible after the clock hides.",
      howWeCalculateScore: {
        formula: "Accuracy Score (0–100%) = 100 − (Mean |Actual − 10,000ms| ÷ 100ms)",
        details: [
          "Timer delta uses `performance.now()` millisecond precision — zero frame-timer rounding tricks.",
          "Reveals whether your internal brain clock runs fast (stopping early) or slow (stopping late).",
          "Score equals 100% minus average deviation percentage across 3 rounds.",
        ],
      },
      scoreUnit: "%",
      higherIsBetter: true,
      dailyChallenges: [
        "Land within ±0.35 seconds of 10.000s on any round",
        "Average 92%+ accuracy across all 3 blind 10s intervals",
        "Try rhythmic 120 BPM silent mental counting!",
      ],
      surpriseEvents: [
        { id: "early-veil-twist", title: "Early Curtain Twist (Hides at 1.2s)", notice: "🎩 Surprise Twist: Display fades earlier at 1.2s — pure rhythm time!", emoji: "⏳", rarity: "uncommon", chancePercent: 25 },
        { id: "rare-chronos-aura", title: "1-in-20 Chronos Precision Aura", notice: "🌌 Rare Hidden Event! Timekeeper star halo active!", emoji: "🌌", rarity: "rare", chancePercent: 5 },
      ],
      badges: [...sharedBadges, { id: "bullseye-100ms", title: "Human Atomic Clock", description: "Stopped within ±150 ms of 10.000 seconds!", emoji: "⏱️" }],
      scoreTiers: [
        {
          id: "time-master",
          label: "Human Chronometer (90%–100%)",
          minScore: 90,
          maxScore: 100,
          companionEmoji: "⏱️",
          companionName: "Master Metronome",
          funFact: "Circadian arousal shifts human time perception slightly: high adrenaline often makes 10 seconds feel longer, causing people to stop early!",
          messages: makeTierMessages("", [
            "Do you have an atomic quartz crystal inside your wrist?! Stunning precision!",
            "Metronome-perfect pacing right up to 10.000 seconds!",
            "Uncanny biological clock! Your brain counted milliseconds silently like magic.",
            "Whoa — stopping within a sliver of 10.0s blindfolded is wild!",
            "Swiss-watch focus! Even hiding the screen early couldn't throw your tempo.",
            "Steady mental rhythm from second 1 to second 10!",
            "Bullseye time intuition! Check your signed offset (±ms) below.",
            "Pure temporal awareness mastery!",
            "Wait — were you tapping your foot at exact 1-second beats?!",
            "Spotless poise without rushing the last two seconds.",
            "Incredible internal pacemaker — right up with trained musicians!",
            "Laser-calm patience nailed that 10-second target!",
            "Precision chronometer badge vibes — brilliant session!",
            "Zero clock-peeking, pure human intuition scoring 90%+!",
            "Master Timekeeper status saved cleanly in your browser!",
          ]),
        },
        ...buildVisionTierSet(
          ["90%+", "⏱️", "Unused"],
          ["Rhythmic Clock (70%–89%)", "🎶", "Beat Counter"],
          ["Drifting Tempo (<70%)", "🌙", "Dreamy Walker"]
        ).slice(1),
      ],
    },

    "optical-illusion-test": {
      id: "optical-illusion-test",
      name: "Optical Illusion Test (Interactive Perception)",
      isHealthRelated: false,
      disclaimer: "Playful perceptual neuroscience showcase — optical illusions happen even when you know the trick!",
      privacyNote: PRIVACY,
      rules: [
        "Complete 1 quick Practice Alignment slider first so you know how live geometric matching works.",
        "Across 5 classic scientific illusions (Müller-Lyer arrows, Ebbinghaus circles, Ponzo tracks, Horizontal-Vertical T, Café Contrast), adjust sliders until parts appear equal — THEN reveal true ruler lines!",
        "Score measures raw geometric closeness (%) while transparently showing how strongly each illusion bent your perception.",
      ],
      practiceDescription: "Practice matching two unobstructed lines using the slider before illusion distortions appear.",
      howWeCalculateScore: {
        formula: "Perception Accuracy (%) = Mean(100 − |User Adjustment Error|%) across 5 interactive illusions",
        details: [
          "Every question renders live scalable SVG geometry adjusted dynamically in real time by your input.",
          "After locking each answer, overlay guide lines reveal exact pixel geometry vs your visual cortex estimate.",
          "Even trained vision scientists fall ~10–25% for Müller-Lyer & Ponzo illusions — it proves your brain decodes 3D depth cues fast!",
        ],
      },
      scoreUnit: "%",
      higherIsBetter: true,
      dailyChallenges: [
        "Beat 85% average geometric accuracy against all 5 illusions",
        "Inspect true overlay geometry lines after every illusion round",
        "Try squinting slightly on Café Luminance — spot how edges trick brightness!",
      ],
      surpriseEvents: [
        { id: "mirror-tilt-illusion", title: "Color Contrast Inversion Aura", notice: "🎨 Surprise Visual: Pastel inversion ring active around this illusion!", emoji: "🌀", rarity: "common", chancePercent: 25 },
        { id: "rare-escher-aura", title: "1-in-20 Escher Architect Halo", notice: "🌌 Rare Hidden Event! Mind-Bender Celebration unlocked!", emoji: "🌌", rarity: "rare", chancePercent: 5 },
      ],
      badges: [...sharedBadges, { id: "illusion-buster", title: "Ruler Eyes", description: "Scored 90%+ pixel accuracy despite optical illusions!", emoji: "📐" }],
      scoreTiers: [
        {
          id: "illusion-ruler",
          label: "Human Laser Ruler (88%–100%)",
          minScore: 88,
          maxScore: 100,
          companionEmoji: "📐",
          companionName: "Pixel Architect",
          funFact: "Neuroscientists call strong illusion susceptibility healthy! Your brain uses arrow angles & context circles to judge 3D depth rapidly.",
          messages: makeTierMessages("", [
            "Human caliper eyes! Barely any perceptual illusion fooled your geometry!",
            "Laser-ruler accuracy straight through Ebbinghaus, Ponzo, and Müller-Lyer traps!",
            "Whoa — your visual cortex isolated exact pixel proportions cleanly!",
            "Master Architect awareness! Even perspective lines couldn't stretch your slider.",
            "88%+ geometric truth despite sneaky framing circles!",
            "Cool-headed measurement skills right there!",
            "Calibrated precision — almost zero perceptual illusion bias!",
            "You resisted automatic 3D-depth shortcuts effortlessly!",
            "Sharp eye separation between target shapes and noisy surroundings!",
            "Clean ruler intuition across contrast, size, and length puzzles!",
            "Artist-grade proportion judgment verified pixel-by-pixel!",
            "Amazing visual honesty — check your illusion-bias summary below!",
            "Precision proportion champion! Try re-testing quickly without squinting.",
            "You saw straight past perspective tricks like a geometry textbook!",
            "Top Illusion Buster score saved privately in your browser!",
          ]),
        },
        ...buildVisionTierSet(
          ["88%+", "📐", "Unused"],
          ["Healthy Cortex Bias (65%–87%)", "🧠", "3D Depth Brain"],
          ["Classic Illusion Fan (<65%)", "🎭", "Magic Believer"]
        ).slice(1),
      ],
    },
  };
}
