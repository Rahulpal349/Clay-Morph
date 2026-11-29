"use client";

import { useEffect, useState } from "react";
import { Eye, Play } from "lucide-react";
import { GAMES_CONFIG, type CelebrationStyle, type SurpriseEventConfig } from "@/config/games.config";
import { cryptoRandomInt } from "@/lib/engines/random";
import {
  type ComputedScoreResult,
  evaluateIllusionScore,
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

type IllusionKind =
  | "practice-bars"
  | "muller-lyer"
  | "ebbinghaus"
  | "ponzo"
  | "horiz-vert"
  | "contrast";

interface IllusionSpec {
  id: IllusionKind;
  title: string;
  prompt: string;
  targetVal: number;
  minVal: number;
  maxVal: number;
  unit: string;
  scienceNote: string;
}

const PRACTICE_ILLUSION: IllusionSpec = {
  id: "practice-bars",
  title: "Practice Alignment",
  prompt: "Slide the purple bar until it matches the exact top black bar width:",
  targetVal: 140,
  minVal: 80,
  maxVal: 200,
  unit: "px",
  scienceNote: "Without arrows or surround context, human visual alignment is nearly exact!",
};

const SCORED_ILLUSIONS: IllusionSpec[] = [
  {
    id: "muller-lyer",
    title: "1. Müller-Lyer Arrows Illusion",
    prompt: "Adjust the bottom inward-wing shaft so its line segment equals the top outward-wing shaft:",
    targetVal: 130,
    minVal: 75,
    maxVal: 185,
    unit: "px",
    scienceNote: "Inward/outward wings trigger 3D corner depth cues, warping apparent length by ~15–25%!",
  },
  {
    id: "ebbinghaus",
    title: "2. Ebbinghaus Size Illusion",
    prompt: "Resize the right center circle (framed by large rings) to match the left center circle:",
    targetVal: 24,
    minVal: 14,
    maxVal: 36,
    unit: "px r",
    scienceNote: "Tiny surrounding circles make centers look bigger; huge neighbors shrink them!",
  },
  {
    id: "ponzo",
    title: "3. Ponzo Converging Tracks",
    prompt: "Stretch the lower bar until it matches the exact upper bar across the narrowing rails:",
    targetVal: 100,
    minVal: 55,
    maxVal: 145,
    unit: "px",
    scienceNote: "Linear perspective signals distance — your brain scales the 'farther' top bar upward!",
  },
  {
    id: "horiz-vert",
    title: "4. Horizontal–Vertical T Illusion",
    prompt: "Adjust the standing vertical bar height until it matches the flat horizontal bar length:",
    targetVal: 130,
    minVal: 80,
    maxVal: 180,
    unit: "px",
    scienceNote: "Vertical bisections consistently look ~10–18% longer than horizontal lines of identical length!",
  },
  {
    id: "contrast",
    title: "5. Simultaneous Luminance Illusion",
    prompt: "Tune the right gray square (on a light card) to match the left square's true brightness:",
    targetVal: 128,
    minVal: 60,
    maxVal: 196,
    unit: "gray",
    scienceNote: "Lateral retinal inhibition makes mid-gray look brighter on dark grounds and darker on bright ones!",
  },
];

function startValAwayFromTarget(spec: IllusionSpec): number {
  const offset = cryptoRandomInt(0, 1) === 0 ? -24 : 24;
  return Math.max(spec.minVal + 6, Math.min(spec.maxVal - 6, spec.targetVal + offset));
}

export default function OpticalIllusionTest() {
  const config = GAMES_CONFIG["optical-illusion-test"];
  const { surprisesOn, setSurprisesOn, soundOn, setSoundOn } = useGamePreferences();

  const [phase, setPhase] = useState<"intro" | "practice" | "testing" | "results">("intro");
  const [stepIdx, setStepIdx] = useState(0);
  const [sliderVal, setSliderVal] = useState(115);
  const [revealed, setRevealed] = useState(false);
  const [errorsPct, setErrorsPct] = useState<number[]>([]);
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

  const spec = phase === "practice" ? PRACTICE_ILLUSION : SCORED_ILLUSIONS[stepIdx] ?? SCORED_ILLUSIONS[0];

  const beginPractice = () => {
    setRevealed(false);
    setSliderVal(startValAwayFromTarget(PRACTICE_ILLUSION));
    setActiveEvent(null);
    setPhase("practice");
  };

  const beginScored = () => {
    setStepIdx(0);
    setErrorsPct([]);
    setRevealed(false);
    setResultBundle(null);
    setActiveEvent(rollSurpriseEvent(config.id, surprisesOn));
    setSliderVal(startValAwayFromTarget(SCORED_ILLUSIONS[0]));
    setPhase("testing");
    playOptionalChime(587);
  };

  const lockAnswer = () => {
    setRevealed(true);
    playOptionalChime(660, 0.1);
  };

  const advanceNext = () => {
    const err = (Math.abs(sliderVal - spec.targetVal) / spec.targetVal) * 100;
    if (phase === "practice") {
      beginScored();
      return;
    }

    const nextErrors = [...errorsPct, err];
    setErrorsPct(nextErrors);

    if (stepIdx + 1 >= SCORED_ILLUSIONS.length) {
      const evalRes = evaluateIllusionScore(nextErrors);
      const msg = drawNonRepeatingResultMessage(config.id, evalRes.tier);
      const celeb = pickNextCelebration();

      const badgeIds = [...checkContextualEasterEggs().badgeIds];
      if (evalRes.primaryScore >= 90) badgeIds.push("illusion-buster");
      if (activeEvent?.rarity === "rare") badgeIds.push("rare-visitor");
      if (incrementSessionStreak() >= 5) badgeIds.push("perfect-streak-5");

      const badgeRes = unlockBadges(config.id, badgeIds);
      const saved = saveRealLocalScore(
        config.id,
        { score: evalRes.primaryScore, label: evalRes.displayValue, timestamp: Date.now() },
        true
      );

      setResultBundle({
        computed: evalRes,
        message: msg,
        celebration: celeb,
        newlyUnlocked: badgeRes.newlyUnlocked,
        allBadges: badgeRes.allUnlocked,
        localScores: saved,
      });
      setPhase("results");
      playOptionalChime(784, 0.22);
    } else {
      const nextIdx = stepIdx + 1;
      setStepIdx(nextIdx);
      setRevealed(false);
      setSliderVal(startValAwayFromTarget(SCORED_ILLUSIONS[nextIdx]));
      if (nextIdx === 2) setActiveEvent(rollSurpriseEvent(config.id, surprisesOn));
    }
  };

  const invertTint = activeEvent?.id === "mirror-tilt-illusion" && surprisesOn && phase === "testing";

  return (
    <div className="space-y-6">
      <GamePreferencesBar
        dailyChallenge={dailyChallenge}
        surprisesOn={surprisesOn}
        onToggleSurprises={setSurprisesOn}
        soundOn={soundOn}
        onToggleSound={setSoundOn}
        onSecretTrigger={() => {
          const res = unlockBadges(config.id, ["secret-combo"]);
          if (res.newlyUnlocked.length > 0) {
            setEasterGreeting("🕵️ Hidden Easter Egg! Code Breaker badge unlocked!");
          }
        }}
        easterGreeting={easterGreeting}
      />

      {phase === "intro" && (
        <ClayCard className="mx-auto max-w-2xl space-y-5 text-center">
          <h2 className="text-2xl font-black text-[#1E1B3A] dark:text-white">
            Interactive Scientific Optical Illusions
          </h2>
          <ul className="mx-auto max-w-md space-y-2 text-left text-xs font-bold text-[#5E597B] dark:text-[#B4AED6]">
            {config.rules.map((r, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-[#5537DF] dark:text-[#C4B5FD]">{i + 1}.</span>
                <span>{r}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap justify-center gap-3">
            <ClayButton variant="secondary" onClick={beginPractice}>
              <span className="inline-flex items-center gap-1.5">
                <Eye className="h-4 w-4" aria-hidden="true" />
                <span>Practice Alignment</span>
              </span>
            </ClayButton>
            <ClayButton onClick={beginScored} withArrow>
              <span className="inline-flex items-center gap-1.5">
                <Play className="h-4 w-4" aria-hidden="true" />
                <span>Start 5 Illusion Tests</span>
              </span>
            </ClayButton>
          </div>
        </ClayCard>
      )}

      {(phase === "practice" || phase === "testing") && (
        <ClayCard className="mx-auto max-w-2xl space-y-5 text-center">
          <div className="flex items-center justify-between text-xs font-extrabold">
            <span className="rounded-full bg-[#ECE8FF] px-3 py-1 text-[#5537DF] dark:bg-[#2E2759] dark:text-[#C4B5FD]">
              {phase === "practice" ? "Practice Slider" : `Illusion ${stepIdx + 1} / ${SCORED_ILLUSIONS.length}`}
            </span>
            <span className="text-[#5E597B] dark:text-[#B4AED6]">{spec.title}</span>
          </div>

          {activeEvent && surprisesOn && phase === "testing" && (
            <div className="animate-clay-reveal rounded-2xl border border-[#7C5CFC]/20 bg-[#F4F0FF] px-3 py-2 text-xs font-extrabold text-[#5537DF] dark:bg-[#2E2759] dark:text-[#C4B5FD]">
              {activeEvent.notice}
            </div>
          )}

          {/* Live Vector Illusion Stage */}
          <div
            className={`flex items-center justify-center rounded-3xl p-4 shadow-inner ${
              invertTint ? "bg-[#F3E8FF] dark:bg-[#2A1D42]" : "bg-white dark:bg-[#191632]"
            }`}
          >
            <svg viewBox="0 0 320 200" className="w-full max-w-md text-[#1E1B3A] dark:text-white">
              {spec.id === "practice-bars" && (
                <>
                  <line x1={160 - 70} y1={72} x2={160 + 70} y2={72} stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
                  <line x1={160 - sliderVal / 2} y1={132} x2={160 + sliderVal / 2} y2={132} stroke="#7C5CFC" strokeWidth="6" strokeLinecap="round" />
                  {revealed && (
                    <>
                      <line x1={160 - 70} y1={52} x2={160 - 70} y2={152} stroke="#22C55E" strokeWidth="2" strokeDasharray="4 4" />
                      <line x1={160 + 70} y1={52} x2={160 + 70} y2={152} stroke="#22C55E" strokeWidth="2" strokeDasharray="4 4" />
                    </>
                  )}
                </>
              )}

              {spec.id === "muller-lyer" && (
                <>
                  {/* Top shaft fixed 130px with outward-flaring wings (>---<) */}
                  <line x1={160 - 65} y1={64} x2={160 + 65} y2={64} stroke="currentColor" strokeWidth="5" />
                  <path d={`M ${160 - 65 - 16} 48 L ${160 - 65} 64 L ${160 - 65 - 16} 80`} fill="none" stroke="currentColor" strokeWidth="4" />
                  <path d={`M ${160 + 65 + 16} 48 L ${160 + 65} 64 L ${160 + 65 + 16} 80`} fill="none" stroke="currentColor" strokeWidth="4" />

                  {/* Bottom user shaft with inward-pointing arrowheads (<--->) */}
                  <line x1={160 - sliderVal / 2} y1={136} x2={160 + sliderVal / 2} y2={136} stroke="#7C5CFC" strokeWidth="5" />
                  <path d={`M ${160 - sliderVal / 2 + 16} 120 L ${160 - sliderVal / 2} 136 L ${160 - sliderVal / 2 + 16} 152`} fill="none" stroke="#7C5CFC" strokeWidth="4" />
                  <path d={`M ${160 + sliderVal / 2 - 16} 120 L ${160 + sliderVal / 2} 136 L ${160 + sliderVal / 2 - 16} 152`} fill="none" stroke="#7C5CFC" strokeWidth="4" />

                  {revealed && (
                    <>
                      <line x1={160 - 65} y1={35} x2={160 - 65} y2={165} stroke="#22C55E" strokeWidth="2" strokeDasharray="4 4" />
                      <line x1={160 + 65} y1={35} x2={160 + 65} y2={165} stroke="#22C55E" strokeWidth="2" strokeDasharray="4 4" />
                    </>
                  )}
                </>
              )}

              {spec.id === "ebbinghaus" && (
                <>
                  {/* Left: target r=24 surrounded by tiny rings */}
                  <circle cx="88" cy="100" r="24" fill="#F97316" />
                  {[0, 60, 120, 180, 240, 300].map((deg) => (
                    <circle
                      key={deg}
                      cx={88 + Math.cos((deg * Math.PI) / 180) * 44}
                      cy={100 + Math.sin((deg * Math.PI) / 180) * 44}
                      r="9"
                      fill="#94A3B8"
                    />
                  ))}

                  {/* Right: adjustable center surrounded by giant circles */}
                  <circle cx="228" cy="100" r={sliderVal} fill="#7C5CFC" />
                  {[0, 72, 144, 216, 288].map((deg) => (
                    <circle
                      key={deg}
                      cx={228 + Math.cos((deg * Math.PI) / 180) * 62}
                      cy={100 + Math.sin((deg * Math.PI) / 180) * 62}
                      r="22"
                      fill="#94A3B8"
                    />
                  ))}

                  {revealed && (
                    <circle cx="228" cy="100" r="24" fill="none" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="4 3" />
                  )}
                </>
              )}

              {spec.id === "ponzo" && (
                <>
                  {/* Converging railway rails */}
                  <line x1="125" y1="20" x2="40" y2="185" stroke="#94A3B8" strokeWidth="4" />
                  <line x1="195" y1="20" x2="280" y2="185" stroke="#94A3B8" strokeWidth="4" />
                  {/* Top reference sleeper 100px */}
                  <line x1={160 - 50} y1="62" x2={160 + 50} y2="62" stroke="#F59E0B" strokeWidth="7" strokeLinecap="round" />
                  {/* Bottom adjustable sleeper */}
                  <line x1={160 - sliderVal / 2} y1="142" x2={160 + sliderVal / 2} y2="142" stroke="#7C5CFC" strokeWidth="7" strokeLinecap="round" />
                  {revealed && (
                    <>
                      <line x1={160 - 50} y1="45" x2={160 - 50} y2="165" stroke="#22C55E" strokeWidth="2" strokeDasharray="4 4" />
                      <line x1={160 + 50} y1="45" x2={160 + 50} y2="165" stroke="#22C55E" strokeWidth="2" strokeDasharray="4 4" />
                    </>
                  )}
                </>
              )}

              {spec.id === "horiz-vert" && (
                <>
                  {/* Inverted T / upright stem adjustable vs horizontal bar fixed 130 */}
                  <line x1={160 - 65} y1="168" x2={160 + 65} y2="168" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
                  <line x1="160" y1="168" x2="160" y2={168 - sliderVal} stroke="#7C5CFC" strokeWidth="6" strokeLinecap="round" />
                  {revealed && (
                    <line x1="120" y1={168 - 130} x2="200" y2={168 - 130} stroke="#22C55E" strokeWidth="2.5" strokeDasharray="5 4" />
                  )}
                </>
              )}

              {spec.id === "contrast" && (
                <>
                  {/* Left: rgb(128,128,128) on deep dark surround */}
                  <rect x="26" y="26" width="122" height="148" rx="16" fill="#1E1B3A" />
                  <rect x="64" y="74" width="46" height="52" rx="8" fill="rgb(128,128,128)" />

                  {/* Right: adjustable gray on bright off-white surround */}
                  <rect x="172" y="26" width="122" height="148" rx="16" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="2" />
                  <rect
                    x="210"
                    y="74"
                    width="46"
                    height="52"
                    rx="8"
                    fill={`rgb(${sliderVal},${sliderVal},${sliderVal})`}
                  />

                  {revealed && (
                    <rect x="206" y="70" width="54" height="60" rx="10" fill="none" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="4 3" />
                  )}
                </>
              )}
            </svg>
          </div>

          <p className="text-xs font-bold text-[#1E1B3A] dark:text-white">{spec.prompt}</p>

          <div className="space-y-1.5">
            <input
              type="range"
              disabled={revealed}
              min={spec.minVal}
              max={spec.maxVal}
              value={sliderVal}
              onChange={(e) => setSliderVal(Number(e.target.value))}
              aria-label="Illusion matching slider"
              className="w-full accent-[#6D4AF6] disabled:opacity-60"
            />
            <p className="text-xs font-extrabold text-[#5E597B] tabular-nums dark:text-[#B4AED6]">
              Current setting: {sliderVal} {spec.unit}
              {revealed ? `  |  Exact Match Target: ${spec.targetVal} ${spec.unit}` : ""}
            </p>
          </div>

          {!revealed ? (
            <ClayButton onClick={lockAnswer} className="w-full" withArrow>
              Lock &amp; Reveal True Geometry
            </ClayButton>
          ) : (
            <div className="animate-tile-pop space-y-3 rounded-2xl bg-[#E4F8EC] p-4 dark:bg-[#1D3E2E]">
              <p className="text-sm font-black text-[#15803D] dark:text-[#86EFAC]">
                Your Offset: {Math.abs(sliderVal - spec.targetVal)} {spec.unit} (
                {Math.max(0, Math.round(100 - (Math.abs(sliderVal - spec.targetVal) / spec.targetVal) * 100))}% match)
              </p>
              <p className="text-xs font-bold text-[#166534] dark:text-[#BBF7D0]">
                {spec.scienceNote}
              </p>
              <ClayButton onClick={advanceNext} className="w-full" withArrow>
                {phase === "practice"
                  ? "Start 5 Scored Illusions"
                  : stepIdx + 1 >= SCORED_ILLUSIONS.length
                    ? "View Final Perception Score"
                    : "Next Illusion"}
              </ClayButton>
            </div>
          )}
        </ClayCard>
      )}

      {phase === "results" && resultBundle && (
        <GameResultCard
          config={config}
          computed={resultBundle.computed}
          surpriseMessage={resultBundle.message}
          celebration={resultBundle.celebration}
          surprisesOn={surprisesOn}
          newlyUnlocked={resultBundle.newlyUnlocked}
          allBadges={resultBundle.allBadges}
          localScores={resultBundle.localScores}
          onPlayAgain={beginScored}
        />
      )}

      <GameScoreGuideCard config={config} />
    </div>
  );
}
