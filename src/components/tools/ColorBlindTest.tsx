"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Eye, Play } from "lucide-react";
import { GAMES_CONFIG, type CelebrationStyle, type SurpriseEventConfig } from "@/config/games.config";
import {
  ShuffleBag,
  cryptoRandomInt,
  cryptoShuffle,
  hashStringUint32,
  mulberry32,
} from "@/lib/engines/random";
import {
  type ColorPlateAnswer,
  type ComputedScoreResult,
  type VisionAxis,
  evaluateColorBlindScore,
  getRealLocalScores,
  saveRealLocalScore,
} from "@/lib/engines/score-engine";
import {
  checkContextualEasterEggs,
  drawNonRepeatingResultMessage,
  getDailyChallenge,
  incrementSessionStreak,
  pickNextCelebration,
  playOptionalChime,
  rollSurpriseEvent,
  unlockBadges,
} from "@/lib/engines/surprise-engine";
import {
  GamePreferencesBar,
  GameResultCard,
  GameScoreGuideCard,
  useGamePreferences,
} from "@/components/games/GameResultCard";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";

interface PaletteTemplate {
  paletteId: string;
  axis: VisionAxis;
  fgHues: string[];
  bgHues: string[];
  note: string;
}

interface PlateInstance extends PaletteTemplate {
  digit: string;
  dotSeed: number;
}

interface PlateReviewItem {
  axis: VisionAxis;
  expected: string;
  typed: string;
  correct: boolean;
}

const SAMPLE_NUMBER_POOL = [
  "2", "3", "5", "6", "7", "8", "9",
  "12", "13", "15", "16", "17", "18", "19",
  "23", "24", "25", "26", "27", "29",
  "34", "35", "36", "38", "39",
  "42", "45", "47", "48", "49",
  "52", "53", "56", "57", "58",
  "63", "64", "67", "68", "69",
  "71", "73", "74", "75", "76", "79",
  "82", "83", "85", "86", "89",
  "92", "93", "95", "96", "97",
];

const CONTROL_PRACTICE_NUMBERS = ["12", "24", "36", "42", "58", "75"];

const INITIAL_PRACTICE_PLATE: PlateInstance = {
  paletteId: "practice-control-orange-blue",
  axis: "control",
  digit: "12",
  dotSeed: 1201,
  fgHues: ["#EA580C", "#F97316", "#FB923C"],
  bgHues: ["#3B82F6", "#60A5FA", "#2563EB"],
  note: "Practice Control Plate — warm orange numeral on crisp blue ground.",
};

const PALETTE_TEMPLATES: Record<VisionAxis, PaletteTemplate[]> = {
  control: [
    {
      paletteId: "ctrl-crimson-slate",
      axis: "control",
      fgHues: ["#DC2626", "#EF4444", "#F87171"],
      bgHues: ["#475569", "#64748B", "#94A3B8"],
      note: "High-contrast reference plate visible cleanly across color vision axes.",
    },
    {
      paletteId: "ctrl-orange-blue",
      axis: "control",
      fgHues: ["#EA580C", "#F97316", "#FB923C"],
      bgHues: ["#2563EB", "#3B82F6", "#60A5FA"],
      note: "High-contrast warm orange vs sky-blue baseline plate.",
    },
    {
      paletteId: "ctrl-amber-indigo",
      axis: "control",
      fgHues: ["#D97706", "#F59E0B", "#FBBF24"],
      bgHues: ["#3730A3", "#4338CA", "#4F46E5"],
      note: "Strong golden-amber reference numeral over deep indigo dots.",
    },
  ],
  protan: [
    {
      paletteId: "protan-amber-olive",
      axis: "protan",
      fgHues: ["#C2410C", "#D97706", "#B45309"],
      bgHues: ["#4D7C0F", "#65A30D", "#84CC16"],
      note: "Red-axis (Protan) confusion plate pairing warm amber-ochre vs yellow-green.",
    },
    {
      paletteId: "protan-crimson-neutral",
      axis: "protan",
      fgHues: ["#DC2626", "#E11D48", "#B91C1C"],
      bgHues: ["#57534E", "#6B7280", "#4B5563"],
      note: "Red-axis discrimination check pairing crimson dots against cool neutral slate.",
    },
    {
      paletteId: "protan-scarlet-moss",
      axis: "protan",
      fgHues: ["#E11D48", "#BE123C", "#F43F5E"],
      bgHues: ["#3F6212", "#4D7C0F", "#65A30D"],
      note: "Rose-scarlet embedded within muted olive–moss background dots.",
    },
    {
      paletteId: "protan-rust-sage",
      axis: "protan",
      fgHues: ["#B91C1C", "#DC2626", "#9A3412"],
      bgHues: ["#6B7280", "#52796F", "#84A98C"],
      note: "Warm rust-crimson dots on desaturated sage-gray camouflage.",
    },
  ],
  deutan: [
    {
      paletteId: "deutan-emerald-rust",
      axis: "deutan",
      fgHues: ["#15803D", "#16A34A", "#22C55E"],
      bgHues: ["#C2410C", "#EA580C", "#D97706"],
      note: "Green-axis (Deutan) plate mixing olive-emerald dots on warm rust orange.",
    },
    {
      paletteId: "deutan-moss-rose",
      axis: "deutan",
      fgHues: ["#65A30D", "#4D7C0F", "#84CC16"],
      bgHues: ["#E11D48", "#BE123C", "#F43F5E"],
      note: "Green-weakness sensitivity test separating mossy green from rose coral.",
    },
    {
      paletteId: "deutan-jade-terracotta",
      axis: "deutan",
      fgHues: ["#059669", "#10B981", "#047857"],
      bgHues: ["#B45309", "#D97706", "#9A3412"],
      note: "Balanced mid-tone green & terracotta hue confusion pair.",
    },
    {
      paletteId: "deutan-forest-salmon",
      axis: "deutan",
      fgHues: ["#166534", "#15803D", "#4ADE80"],
      bgHues: ["#FB7185", "#F97316", "#EA580C"],
      note: "Forest green numeral blended against coral-salmon field dots.",
    },
  ],
  tritan: [
    {
      paletteId: "tritan-violet-teal",
      axis: "tritan",
      fgHues: ["#7C3AED", "#8B5CF6", "#6D28D9"],
      bgHues: ["#0D9488", "#14B8A6", "#0F766E"],
      note: "Blue–Yellow (Tritan) sensitivity check comparing violet and teal cones.",
    },
    {
      paletteId: "tritan-sky-lime",
      axis: "tritan",
      fgHues: ["#0284C7", "#0EA5E9", "#0369A1"],
      bgHues: ["#84CC16", "#A3E635", "#65A30D"],
      note: "Sky blue numeral embedded within chartreuse–lime dots (Tritan axis).",
    },
    {
      paletteId: "tritan-indigo-gold",
      axis: "tritan",
      fgHues: ["#4338CA", "#4F46E5", "#6366F1"],
      bgHues: ["#CA8A04", "#EAB308", "#A16207"],
      note: "Deep periwinkle–indigo numeral over muted mustard-gold background.",
    },
  ],
};

type Segment = [number, number, number, number];
type ArcSpec = { cx: number; cy: number; r: number; a0: number; a1: number };

interface DigitGeometry {
  segments?: Segment[];
  arcs?: ArcSpec[];
}

// Smooth normalized [0..1] x [0..1] geometric strokes for crisp numerals 0-9
const DIGIT_SHAPES: Record<string, DigitGeometry> = {
  "0": {
    arcs: [
      { cx: 0.5, cy: 0.34, r: 0.28, a0: 180, a1: 360 },
      { cx: 0.5, cy: 0.66, r: 0.28, a0: 0, a1: 180 },
    ],
    segments: [
      [0.22, 0.34, 0.22, 0.66],
      [0.78, 0.34, 0.78, 0.66],
    ],
  },
  "1": {
    segments: [
      [0.26, 0.23, 0.54, 0.06],
      [0.54, 0.06, 0.54, 0.94],
      [0.24, 0.94, 0.84, 0.94],
    ],
  },
  "2": {
    arcs: [{ cx: 0.5, cy: 0.31, r: 0.25, a0: 195, a1: 388 }],
    segments: [
      [0.72, 0.43, 0.16, 0.94],
      [0.16, 0.94, 0.86, 0.94],
    ],
  },
  "3": {
    arcs: [
      { cx: 0.48, cy: 0.28, r: 0.22, a0: -155, a1: 95 },
      { cx: 0.48, cy: 0.71, r: 0.23, a0: -95, a1: 155 },
    ],
  },
  "4": {
    segments: [
      [0.68, 0.06, 0.14, 0.66],
      [0.14, 0.66, 0.9, 0.66],
      [0.68, 0.06, 0.68, 0.94],
    ],
  },
  "5": {
    segments: [
      [0.82, 0.06, 0.26, 0.06],
      [0.26, 0.06, 0.24, 0.47],
    ],
    arcs: [{ cx: 0.5, cy: 0.68, r: 0.26, a0: -135, a1: 145 }],
  },
  "6": {
    segments: [
      [0.68, 0.07, 0.36, 0.26],
      [0.36, 0.26, 0.23, 0.65],
    ],
    arcs: [{ cx: 0.5, cy: 0.68, r: 0.26, a0: 0, a1: 360 }],
  },
  "7": {
    segments: [
      [0.14, 0.06, 0.86, 0.06],
      [0.86, 0.06, 0.38, 0.94],
    ],
  },
  "8": {
    arcs: [
      { cx: 0.5, cy: 0.27, r: 0.21, a0: 0, a1: 360 },
      { cx: 0.5, cy: 0.7, r: 0.24, a0: 0, a1: 360 },
    ],
  },
  "9": {
    arcs: [{ cx: 0.48, cy: 0.3, r: 0.24, a0: 0, a1: 360 }],
    segments: [
      [0.72, 0.32, 0.68, 0.68],
      [0.68, 0.68, 0.32, 0.94],
    ],
  },
};

function distPointToSegment(px: number, py: number, [x1, y1, x2, y2]: Segment): number {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const lenSq = dx * dx + dy * dy;
  if (lenSq === 0) return Math.hypot(px - x1, py - y1);
  const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / lenSq));
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}

function normalizeAngleDeg(deg: number): number {
  return ((deg % 360) + 360) % 360;
}

function isAngleInRange(angDeg: number, a0: number, a1: number): boolean {
  const span = a1 - a0;
  if (span >= 360) return true;
  const a = normalizeAngleDeg(angDeg);
  const s = normalizeAngleDeg(a0);
  const e = normalizeAngleDeg(a1);
  if (s <= e) return a >= s && a <= e;
  return a >= s || a <= e;
}

function distPointToArc(px: number, py: number, arc: ArcSpec): number {
  const dx = px - arc.cx;
  const dy = py - arc.cy;
  const ang = (Math.atan2(dy, dx) * 180) / Math.PI;
  if (isAngleInRange(ang, arc.a0, arc.a1)) {
    return Math.abs(Math.hypot(dx, dy) - arc.r);
  }
  const rad0 = (arc.a0 * Math.PI) / 180;
  const rad1 = (arc.a1 * Math.PI) / 180;
  const d0 = Math.hypot(px - (arc.cx + arc.r * Math.cos(rad0)), py - (arc.cy + arc.r * Math.sin(rad0)));
  const d1 = Math.hypot(px - (arc.cx + arc.r * Math.cos(rad1)), py - (arc.cy + arc.r * Math.sin(rad1)));
  return Math.min(d0, d1);
}

function distToSingleDigitBox(
  px: number,
  py: number,
  char: string,
  boxX: number,
  boxY: number,
  boxW: number,
  boxH: number
): number {
  const geom = DIGIT_SHAPES[char];
  if (!geom) return Infinity;
  const nx = (px - boxX) / boxW;
  const ny = (py - boxY) / boxH;
  if (nx < -0.25 || nx > 1.25 || ny < -0.25 || ny > 1.25) return Infinity;

  let minD = Infinity;
  for (const seg of geom.segments ?? []) {
    minD = Math.min(minD, distPointToSegment(nx, ny, seg));
  }
  for (const arc of geom.arcs ?? []) {
    minD = Math.min(minD, distPointToArc(nx, ny, arc));
  }
  return minD * Math.min(boxW, boxH);
}

function distToPlateNumeral(px: number, py: number, digit: string): { dist: number; strokeRadius: number } {
  const chars = digit.split("");
  if (chars.length === 1) {
    return {
      dist: distToSingleDigitBox(px, py, chars[0], 84, 66, 92, 128),
      strokeRadius: 12.5,
    };
  }
  const d1 = distToSingleDigitBox(px, py, chars[0], 48, 76, 70, 108);
  const d2 = distToSingleDigitBox(px, py, chars[1], 142, 76, 70, 108);
  return {
    dist: Math.min(d1, d2),
    strokeRadius: 10.5,
  };
}

interface DotCircle {
  cx: number;
  cy: number;
  r: number;
  fill: string;
}

function generateIshiharaDots(plate: PlateInstance): DotCircle[] {
  const rng = mulberry32(hashStringUint32(`${plate.paletteId}-${plate.digit}-${plate.dotSeed}`));
  const dots: DotCircle[] = [];
  const center = 130;
  const maxRadius = 122;

  const cellSize = 16;
  const gridCols = Math.ceil(260 / cellSize);
  const buckets = new Map<number, number[]>();

  const addDot = (dot: DotCircle) => {
    const idx = dots.length;
    dots.push(dot);
    const gx = Math.floor(dot.cx / cellSize);
    const gy = Math.floor(dot.cy / cellSize);
    const key = gy * gridCols + gx;
    const arr = buckets.get(key);
    if (arr) arr.push(idx);
    else buckets.set(key, [idx]);
  };

  const canPlace = (cx: number, cy: number, r: number, gap: number) => {
    if (Math.hypot(cx - center, cy - center) + r > maxRadius) return false;
    const gx = Math.floor(cx / cellSize);
    const gy = Math.floor(cy / cellSize);
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        const list = buckets.get((gy + dy) * gridCols + (gx + dx));
        if (!list) continue;
        for (let k = 0; k < list.length; k++) {
          const d = dots[list[k]];
          if (Math.hypot(cx - d.cx, cy - d.cy) < r + d.r + gap) return false;
        }
      }
    }
    return true;
  };

  const fgTiers = [
    { attempts: 2400, rMin: 3.1, rSpan: 1.5, gap: 0.45 },
    { attempts: 3200, rMin: 1.6, rSpan: 1.4, gap: 0.35 },
  ];
  for (const tier of fgTiers) {
    for (let attempt = 0; attempt < tier.attempts && dots.length < 340; attempt++) {
      const cx = 38 + rng() * 184;
      const cy = 56 + rng() * 148;
      const r = tier.rMin + rng() * tier.rSpan;
      const { dist, strokeRadius } = distToPlateNumeral(cx, cy, plate.digit);
      if (dist > strokeRadius - r * 0.15) continue;
      if (!canPlace(cx, cy, r, tier.gap)) continue;
      const fill = plate.fgHues[Math.floor(rng() * plate.fgHues.length)];
      addDot({ cx: Number(cx.toFixed(1)), cy: Number(cy.toFixed(1)), r: Number(r.toFixed(1)), fill });
    }
  }

  const bgTiers = [
    { attempts: 4500, rMin: 4.0, rSpan: 2.5, gap: 0.55 },
    { attempts: 5500, rMin: 1.8, rSpan: 1.9, gap: 0.4 },
  ];
  for (const tier of bgTiers) {
    for (let attempt = 0; attempt < tier.attempts && dots.length < 1150; attempt++) {
      const angle = rng() * Math.PI * 2;
      const distFromCenter = Math.sqrt(rng()) * (maxRadius - 2);
      const cx = center + Math.cos(angle) * distFromCenter;
      const cy = center + Math.sin(angle) * distFromCenter;
      const r = tier.rMin + rng() * tier.rSpan;
      const { dist, strokeRadius } = distToPlateNumeral(cx, cy, plate.digit);
      if (dist < strokeRadius + r + 0.7) continue;
      if (!canPlace(cx, cy, r, tier.gap)) continue;
      const fill = plate.bgHues[Math.floor(rng() * plate.bgHues.length)];
      addDot({ cx: Number(cx.toFixed(1)), cy: Number(cy.toFixed(1)), r: Number(r.toFixed(1)), fill });
    }
  }

  return dots;
}

function buildBalancedDeck(numberBag: ShuffleBag<string>): PlateInstance[] {
  const chosenTemplates: PaletteTemplate[] = [
    ...cryptoShuffle(PALETTE_TEMPLATES.control).slice(0, 2),
    ...cryptoShuffle(PALETTE_TEMPLATES.protan).slice(0, 3),
    ...cryptoShuffle(PALETTE_TEMPLATES.deutan).slice(0, 3),
    ...cryptoShuffle(PALETTE_TEMPLATES.tritan).slice(0, 2),
  ];

  const shuffledTemplates = cryptoShuffle(chosenTemplates);
  return shuffledTemplates.map((tpl) => ({
    ...tpl,
    digit: numberBag.next(),
    dotSeed: cryptoRandomInt(1000, 999999),
  }));
}

export default function ColorBlindTest() {
  const config = GAMES_CONFIG["color-blind-test"];
  const { surprisesOn, setSurprisesOn, soundOn, setSoundOn } = useGamePreferences();

  const numberBagRef = useRef<ShuffleBag<string> | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const [phase, setPhase] = useState<"intro" | "practice" | "testing" | "results">("intro");
  const [practicePlate, setPracticePlate] = useState<PlateInstance>(INITIAL_PRACTICE_PLATE);
  const [deck, setDeck] = useState<PlateInstance[]>([INITIAL_PRACTICE_PLATE]);
  const [plateIdx, setPlateIdx] = useState(0);
  const [typedNumber, setTypedNumber] = useState("");
  const [answers, setAnswers] = useState<ColorPlateAnswer[]>([]);
  const [reviewRows, setReviewRows] = useState<PlateReviewItem[]>([]);
  const [practiceFeedback, setPracticeFeedback] = useState<string | null>(null);
  const [activeEvent, setActiveEvent] = useState<SurpriseEventConfig | null>(null);
  const [dailyChallenge, setDailyChallenge] = useState(config.dailyChallenges[0]);
  const [easterGreeting, setEasterGreeting] = useState<string | null>(null);

  const [resultBundle, setResultBundle] = useState<{
    computed: ComputedScoreResult;
    message: string;
    celebration: CelebrationStyle;
    newlyUnlocked: ReturnType<typeof unlockBadges>["newlyUnlocked"];
    allBadges: ReturnType<typeof unlockBadges>["allUnlocked"];
    localScores: ReturnType<typeof getRealLocalScores>;
  } | null>(null);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      setDailyChallenge(getDailyChallenge(config.id).challenge);
      const eggs = checkContextualEasterEggs();
      if (eggs.greeting) setEasterGreeting(eggs.greeting);
    });
    return () => window.cancelAnimationFrame(raf);
  }, [config.id]);

  useEffect(() => {
    if (phase === "practice" || phase === "testing") {
      const raf = window.requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
      return () => window.cancelAnimationFrame(raf);
    }
    return undefined;
  }, [phase, plateIdx]);

  const activePlate = phase === "practice" ? practicePlate : deck[plateIdx] ?? INITIAL_PRACTICE_PLATE;
  const dots = useMemo(() => generateIshiharaDots(activePlate), [activePlate]);

  const startPractice = () => {
    const ctrlDigit =
      CONTROL_PRACTICE_NUMBERS[cryptoRandomInt(0, CONTROL_PRACTICE_NUMBERS.length - 1)];
    setPracticePlate({
      ...INITIAL_PRACTICE_PLATE,
      digit: ctrlDigit,
      dotSeed: cryptoRandomInt(1000, 999999),
    });
    setPracticeFeedback(null);
    setTypedNumber("");
    setPhase("practice");
  };

  const startTest = () => {
    if (!numberBagRef.current) {
      numberBagRef.current = new ShuffleBag(SAMPLE_NUMBER_POOL);
    }
    const freshDeck = buildBalancedDeck(numberBagRef.current);
    setDeck(freshDeck);
    setPlateIdx(0);
    setTypedNumber("");
    setAnswers([]);
    setReviewRows([]);
    setResultBundle(null);
    setActiveEvent(rollSurpriseEvent(config.id, surprisesOn));
    setPhase("testing");
    playOptionalChime(587);
  };

  const finishTest = useCallback(
    (finalAnswers: ColorPlateAnswer[]) => {
      const evalRes = evaluateColorBlindScore(finalAnswers);
      const msg = drawNonRepeatingResultMessage(config.id, evalRes.tier);
      const celeb = pickNextCelebration();

      const badgeIds: string[] = [...checkContextualEasterEggs().badgeIds];
      if (evalRes.primaryScore === 100) badgeIds.push("eagle-eye-100");
      if (activeEvent?.rarity === "rare") badgeIds.push("rare-visitor");
      if (incrementSessionStreak() >= 5) badgeIds.push("perfect-streak-5");

      const badgeRes = unlockBadges(config.id, badgeIds);
      const savedScores = saveRealLocalScore(
        config.id,
        { score: evalRes.primaryScore, label: evalRes.displayValue },
        true
      );

      setResultBundle({
        computed: evalRes,
        message: msg,
        celebration: celeb,
        newlyUnlocked: badgeRes.newlyUnlocked,
        allBadges: badgeRes.allUnlocked,
        localScores: savedScores,
      });
      setPhase("results");
      playOptionalChime(784, 0.22);
    },
    [config.id, activeEvent]
  );

  const submitPlateAnswer = (rawInput: string) => {
    const cleaned = rawInput.trim().replace(/^0+(?=\d)/, "");

    if (phase === "practice") {
      const ok = cleaned === practicePlate.digit;
      setPracticeFeedback(
        ok
          ? `✅ Spot on! You typed ${practicePlate.digit} cleanly on the practice plate.`
          : `ℹ️ The practice control numeral was ${practicePlate.digit} — ready to begin the scored 10-plate test?`
      );
      return;
    }

    if (phase !== "testing") return;
    const isHit = cleaned === activePlate.digit;
    playOptionalChime(isHit ? 660 : 440, 0.08);

    const nextAnswers: ColorPlateAnswer[] = [
      ...answers,
      {
        axis: activePlate.axis,
        expected: activePlate.digit,
        userAnswer: cleaned || "None",
      },
    ];
    const nextReview: PlateReviewItem[] = [
      ...reviewRows,
      {
        axis: activePlate.axis,
        expected: activePlate.digit,
        typed: cleaned || "No number",
        correct: isHit,
      },
    ];

    setAnswers(nextAnswers);
    setReviewRows(nextReview);
    setTypedNumber("");

    if (plateIdx + 1 >= deck.length) {
      finishTest(nextAnswers);
    } else {
      setPlateIdx((i) => i + 1);
      if (cryptoRandomInt(1, 100) <= 20) {
        setActiveEvent(rollSurpriseEvent(config.id, surprisesOn));
      }
    }
  };

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!typedNumber.trim()) return;
    submitPlateAnswer(typedNumber);
  };

  const triggerSecretEasterEgg = () => {
    const res = unlockBadges(config.id, ["secret-combo"]);
    if (res.newlyUnlocked.length > 0) {
      setEasterGreeting("🕵️ Hidden Easter Egg! Code Breaker badge unlocked!");
    }
  };

  return (
    <div className="space-y-6">
      <GamePreferencesBar
        dailyChallenge={dailyChallenge}
        surprisesOn={surprisesOn}
        onToggleSurprises={setSurprisesOn}
        soundOn={soundOn}
        onToggleSound={setSoundOn}
        onSecretTrigger={triggerSecretEasterEgg}
        easterGreeting={easterGreeting}
      />

      {phase === "intro" && (
        <ClayCard className="mx-auto max-w-2xl space-y-5 text-center">
          <span className="inline-block rounded-full bg-[#FFE8F0] px-3.5 py-1 text-xs font-extrabold text-[#BE185D] dark:bg-[#462134] dark:text-[#F9A8D4]">
            For fun and awareness only, not a medical diagnosis.
          </span>
          <h2 className="text-2xl font-black text-[#1E1B3A] dark:text-white">
            Ishihara-Style Typed Color Plate Check
          </h2>
          <p className="mx-auto max-w-lg text-xs font-semibold text-[#5E597B] dark:text-[#B4AED6]">
            Draws 10 procedural dot plates from {SAMPLE_NUMBER_POOL.length} unique numbers across
            Control, Red (Protan), Green (Deutan), and Blue–Yellow (Tritan) axes — no multiple-choice
            hints.
          </p>
          <ul className="mx-auto max-w-md space-y-2 text-left text-xs font-bold text-[#5E597B] dark:text-[#B4AED6]">
            {config.rules.map((r, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-[#5537DF] dark:text-[#C4B5FD]">{i + 1}.</span>
                <span>{r}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap justify-center gap-3">
            <ClayButton onClick={startPractice} variant="secondary">
              <span className="inline-flex items-center gap-1.5">
                <Eye className="h-4 w-4" aria-hidden="true" />
                <span>Start Practice Plate</span>
              </span>
            </ClayButton>
            <ClayButton onClick={startTest} withArrow>
              <span className="inline-flex items-center gap-1.5">
                <Play className="h-4 w-4" aria-hidden="true" />
                <span>Begin 10 Scored Plates</span>
              </span>
            </ClayButton>
          </div>
        </ClayCard>
      )}

      {(phase === "practice" || phase === "testing") && (
        <ClayCard className="mx-auto max-w-2xl space-y-5 text-center">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold">
            <span className="rounded-full bg-[#ECE8FF] px-3 py-1 text-[#5537DF] dark:bg-[#2E2759] dark:text-[#C4B5FD]">
              {phase === "practice"
                ? "Practice Round (Un-scored)"
                : `Plate ${plateIdx + 1} of ${deck.length}`}
            </span>
            <span className="text-[#5E597B] dark:text-[#B4AED6]">
              {activePlate.axis === "control"
                ? "Control Plate"
                : `${activePlate.axis.toUpperCase()} Axis Check`}
            </span>
          </div>

          {activeEvent && surprisesOn && phase === "testing" && (
            <div className="animate-clay-reveal rounded-2xl border border-[#7C5CFC]/20 bg-[#F4F0FF] px-3.5 py-2 text-xs font-extrabold text-[#5537DF] dark:bg-[#2E2759] dark:text-[#C4B5FD]">
              {activeEvent.notice}
            </div>
          )}

          <div className="mx-auto w-60 sm:w-64">
            <svg
              viewBox="0 0 260 260"
              role="img"
              aria-label="Color vision dot plate"
              className="w-full rounded-full bg-white p-2 shadow-inner dark:bg-[#191632]"
            >
              {dots.map((d, i) => (
                <circle key={i} cx={d.cx} cy={d.cy} r={d.r} fill={d.fill} />
              ))}
            </svg>
          </div>

          <p className="text-xs font-bold text-[#5E597B] dark:text-[#B4AED6]">
            Type the number you see inside the dots:
          </p>

          <form
            onSubmit={handleFormSubmit}
            className="mx-auto flex max-w-sm flex-col items-center gap-3 sm:flex-row"
          >
            <input
              ref={inputRef}
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              maxLength={2}
              autoComplete="off"
              aria-label="Type the number you see in the plate"
              placeholder="Type #"
              value={typedNumber}
              onChange={(e) => setTypedNumber(e.target.value.replace(/[^0-9]/g, ""))}
              className="clay-input h-12 w-full flex-1 text-center text-2xl font-black tracking-widest text-[#1E1B3A] tabular-nums dark:text-white"
            />
            <ClayButton
              type="submit"
              disabled={!typedNumber.trim()}
              className="w-full shrink-0 sm:w-auto"
            >
              Submit
            </ClayButton>
          </form>

          <div>
            <button
              type="button"
              onClick={() => submitPlateAnswer("None")}
              className="cursor-pointer text-xs font-bold text-[#6F6B8A] underline-offset-4 hover:underline dark:text-[#B4AED6]"
            >
              Can&apos;t see a number? Skip plate
            </button>
          </div>

          {phase === "practice" && practiceFeedback && (
            <div className="animate-tile-pop space-y-3 rounded-2xl bg-[#E4F8EC] p-4 dark:bg-[#1D3E2E]">
              <p className="text-sm font-black text-[#15803D] dark:text-[#86EFAC]">
                {practiceFeedback}
              </p>
              <ClayButton onClick={startTest} withArrow>
                Start Scored 10-Plate Test
              </ClayButton>
            </div>
          )}
        </ClayCard>
      )}

      {phase === "results" && resultBundle && (
        <div className="space-y-5">
          <GameResultCard
            config={config}
            computed={resultBundle.computed}
            surpriseMessage={resultBundle.message}
            celebration={resultBundle.celebration}
            surprisesOn={surprisesOn}
            newlyUnlocked={resultBundle.newlyUnlocked}
            allBadges={resultBundle.allBadges}
            localScores={resultBundle.localScores}
            onPlayAgain={startTest}
            extraNote="Screen warmth / blue-light filters can reduce olive-red sensitivity — try neutral brightness when comparing runs."
          />

          <ClayCard className="mx-auto max-w-2xl space-y-3">
            <h3 className="text-sm font-black text-[#1E1B3A] dark:text-white">
              Plate-by-Plate Typed Review
            </h3>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
              {reviewRows.map((row, idx) => (
                <div
                  key={idx}
                  className={`rounded-2xl border p-2.5 text-center text-xs ${
                    row.correct
                      ? "border-[#22C55E]/30 bg-[#E4F8EC]/60 dark:bg-[#1A3528]"
                      : "border-[#F43F5E]/30 bg-[#FFF1F2]/70 dark:bg-[#3A1C26]"
                  }`}
                >
                  <p className="text-[10px] font-extrabold uppercase text-[#6F6B8A] dark:text-[#B4AED6]">
                    #{idx + 1} · {row.axis}
                  </p>
                  <p className="mt-0.5 text-base font-black text-[#1E1B3A] tabular-nums dark:text-white">
                    {row.expected}
                  </p>
                  <p
                    className={`text-[11px] font-bold ${
                      row.correct
                        ? "text-[#15803D] dark:text-[#86EFAC]"
                        : "text-[#BE123C] dark:text-[#FDA4AF]"
                    }`}
                  >
                    {row.correct ? "Matched" : `Typed: ${row.typed}`}
                  </p>
                </div>
              ))}
            </div>
          </ClayCard>
        </div>
      )}

      <GameScoreGuideCard config={config} />
    </div>
  );
}
