"use client";

import { useEffect, useState } from "react";
import { Eye, Play, RotateCcw } from "lucide-react";
import { GAMES_CONFIG, type CelebrationStyle, type SurpriseEventConfig } from "@/config/games.config";
import {
  type ComputedScoreResult,
  evaluateBlindSpotScore,
  getRealLocalScores,
  saveRealLocalScore,
} from "@/lib/engines/score-engine";
import {
  checkContextualEasterEggs,
  drawNonRepeatingResultMessage,
  getDailyChallenge,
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

export default function BlindSpotTest() {
  const config = GAMES_CONFIG["blind-spot-test"];
  const { surprisesOn, setSurprisesOn, soundOn, setSoundOn } = useGamePreferences();

  const [phase, setPhase] = useState<"intro" | "practice" | "right-eye" | "left-eye" | "results">("intro");
  const [distanceCm, setDistanceCm] = useState(45);
  const [excursionPct, setExcursionPct] = useState(0); // 0 to 100 across temporal track
  const [autoGlide, setAutoGlide] = useState(false);
  const [rightAngleDeg, setRightAngleDeg] = useState<number | null>(null);
  const [practiceLocked, setPracticeLocked] = useState(false);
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

  // Smooth optional auto-glide when enabled
  useEffect(() => {
    if (!autoGlide || (phase !== "right-eye" && phase !== "left-eye")) return;
    const id = window.setInterval(() => {
      setExcursionPct((p) => (p >= 100 ? 0 : Number((p + 1.2).toFixed(1))));
    }, 100);
    return () => window.clearInterval(id);
  }, [autoGlide, phase]);

  // Convert slider excursion (0..100%) to approx 0..22cm lateral displacement for visual angle math
  const computeAngleDeg = (pct: number) => {
    const lateralCm = (pct / 100) * 20;
    return (Math.atan(lateralCm / Math.max(25, distanceCm)) * 180) / Math.PI;
  };

  const currentAngleDeg = computeAngleDeg(excursionPct);

  const startTest = () => {
    setExcursionPct(12);
    setAutoGlide(false);
    setRightAngleDeg(null);
    setResultBundle(null);
    setActiveEvent(rollSurpriseEvent(config.id, surprisesOn));
    setPhase("right-eye");
    playOptionalChime(587);
  };

  const recordDisappearance = (found: boolean) => {
    const angle = found ? Number(currentAngleDeg.toFixed(1)) : null;

    if (phase === "right-eye") {
      setRightAngleDeg(angle);
      setExcursionPct(12);
      setAutoGlide(false);
      setPhase("left-eye");
      playOptionalChime(659, 0.08);
      return;
    }

    if (phase === "left-eye") {
      setAutoGlide(false);
      const evalRes = evaluateBlindSpotScore(angle, rightAngleDeg);
      const msg = drawNonRepeatingResultMessage(config.id, evalRes.tier);
      const celeb = pickNextCelebration();

      const badgeIds = [...checkContextualEasterEggs().badgeIds];
      if (angle !== null && rightAngleDeg !== null) badgeIds.push("blindspot-mapped");
      if (activeEvent?.rarity === "rare") badgeIds.push("rare-visitor");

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
    }
  };

  const dotBgColor = activeEvent?.id === "brain-fill-twist" && surprisesOn ? "#6D4AF6" : "#1E1B3A";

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
          <span className="inline-block rounded-full bg-[#FFE8F0] px-3.5 py-1 text-xs font-extrabold text-[#BE185D] dark:bg-[#462134] dark:text-[#F9A8D4]">
            For fun and awareness only, not a medical diagnosis.
          </span>
          <h2 className="text-2xl font-black text-[#1E1B3A] dark:text-white">
            Interactive Mariotte Blind Spot Explorer
          </h2>
          <ul className="mx-auto max-w-md space-y-2 text-left text-xs font-bold text-[#5E597B] dark:text-[#B4AED6]">
            {config.rules.map((r, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-[#5537DF] dark:text-[#C4B5FD]">{i + 1}.</span>
                <span>{r}</span>
              </li>
            ))}
          </ul>

          <div className="mx-auto max-w-sm space-y-1.5 rounded-2xl bg-[#F8F6FF] p-3.5 text-left dark:bg-[#1B1735]">
            <div className="flex justify-between text-xs font-extrabold">
              <span className="text-[#5E597B] dark:text-[#B4AED6]">Approx Screen Viewing Distance:</span>
              <span className="text-[#5537DF] dark:text-[#C4B5FD]">{distanceCm} cm</span>
            </div>
            <input
              type="range"
              min={30}
              max={65}
              value={distanceCm}
              onChange={(e) => setDistanceCm(Number(e.target.value))}
              aria-label="Viewing distance in centimeters"
              className="w-full accent-[#6D4AF6]"
            />
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <ClayButton variant="secondary" onClick={() => { setPracticeLocked(false); setPhase("practice"); }}>
              <span className="inline-flex items-center gap-1.5">
                <Eye className="h-4 w-4" aria-hidden="true" />
                <span>Practice Steady Gaze</span>
              </span>
            </ClayButton>
            <ClayButton onClick={startTest} withArrow>
              <span className="inline-flex items-center gap-1.5">
                <Play className="h-4 w-4" aria-hidden="true" />
                <span>Find My Blind Spot</span>
              </span>
            </ClayButton>
          </div>
        </ClayCard>
      )}

      {phase === "practice" && (
        <ClayCard className="mx-auto max-w-2xl space-y-5 text-center">
          <span className="rounded-full bg-[#ECE8FF] px-3 py-1 text-xs font-extrabold text-[#5537DF] dark:bg-[#2E2759] dark:text-[#C4B5FD]">
            Practice Fixation Drill (Un-scored)
          </span>
          <div className="flex items-center justify-between rounded-3xl bg-white px-8 py-12 shadow-inner dark:bg-[#191632]">
            <span className="text-3xl font-black text-[#5537DF] dark:text-[#C4B5FD]">★</span>
            <span className="h-6 w-6 rounded-full bg-[#F43F5E]" />
          </div>
          <p className="text-xs font-bold text-[#5E597B] dark:text-[#B4AED6]">
            {config.practiceDescription} Lock onto the star (★) and notice the pink dot without moving your eyeballs toward it.
          </p>
          {!practiceLocked ? (
            <ClayButton variant="secondary" onClick={() => setPracticeLocked(true)}>
              I Held My Gaze on ★
            </ClayButton>
          ) : (
            <ClayButton onClick={startTest} withArrow>
              Begin Right Eye Check
            </ClayButton>
          )}
        </ClayCard>
      )}

      {(phase === "right-eye" || phase === "left-eye") && (
        <ClayCard className="mx-auto max-w-3xl space-y-5 text-center">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold">
            <span className="rounded-full bg-[#ECE8FF] px-3 py-1 text-[#5537DF] dark:bg-[#2E2759] dark:text-[#C4B5FD]">
              {phase === "right-eye"
                ? "Step 1/2: Cover LEFT eye • Stare at ★ with RIGHT eye"
                : "Step 2/2: Cover RIGHT eye • Stare at ★ with LEFT eye"}
            </span>
            <span className="text-[#5E597B] tabular-nums dark:text-[#B4AED6]">
              Angle: {currentAngleDeg.toFixed(1)}°
            </span>
          </div>

          {activeEvent && surprisesOn && (
            <div className="animate-clay-reveal rounded-2xl border border-[#7C5CFC]/20 bg-[#F4F0FF] px-3.5 py-2 text-xs font-extrabold text-[#5537DF] dark:bg-[#2E2759] dark:text-[#C4B5FD]">
              {activeEvent.notice}
            </div>
          )}

          {/* Wide Fixation Track: for Right eye star sits left and dot moves right; flipped for Left eye */}
          <div className="relative flex h-36 items-center overflow-hidden rounded-3xl bg-white px-6 shadow-inner sm:px-10 dark:bg-[#191632]">
            {phase === "right-eye" ? (
              <>
                <span className="z-10 shrink-0 text-3xl font-black text-[#5537DF] select-none dark:text-[#C4B5FD]">
                  ★
                </span>
                <div className="relative mx-4 h-1 flex-1">
                  <span
                    className="absolute top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full transition-colors"
                    style={{
                      left: `${Math.min(96, Math.max(8, excursionPct))}%`,
                      backgroundColor: dotBgColor,
                    }}
                  />
                </div>
              </>
            ) : (
              <>
                <div className="relative mx-4 h-1 flex-1">
                  <span
                    className="absolute top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full transition-colors"
                    style={{
                      left: `${Math.max(4, Math.min(92, 100 - excursionPct))}%`,
                      backgroundColor: dotBgColor,
                    }}
                  />
                </div>
                <span className="z-10 shrink-0 text-3xl font-black text-[#5537DF] select-none dark:text-[#C4B5FD]">
                  ★
                </span>
              </>
            )}
          </div>

          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-[#5E597B] dark:text-[#B4AED6]">
              <span>Slide dot outward slowly while staring at ★:</span>
              <button
                type="button"
                onClick={() => setAutoGlide((g) => !g)}
                className="cursor-pointer rounded-full bg-[#F4F1FF] px-3 py-1 text-xs font-extrabold text-[#5537DF] dark:bg-[#2A244D] dark:text-[#C4B5FD]"
              >
                {autoGlide ? "⏸ Pause Glide" : "▶ Auto-Glide Dot"}
              </button>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              step={0.5}
              value={excursionPct}
              onChange={(e) => {
                setAutoGlide(false);
                setExcursionPct(Number(e.target.value));
              }}
              aria-label="Lateral dot distance slider"
              className="w-full accent-[#6D4AF6]"
            />
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <ClayButton onClick={() => recordDisappearance(true)} withArrow>
              Target Vanished Here ({currentAngleDeg.toFixed(1)}°)
            </ClayButton>
            <ClayButton variant="secondary" onClick={() => recordDisappearance(false)}>
              <span className="inline-flex items-center gap-1.5">
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Didn&apos;t Vanish</span>
              </span>
            </ClayButton>
          </div>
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
          onPlayAgain={startTest}
          extraNote="Physiological blind spots (~12°–18°) exist naturally in every healthy eye where the optic nerve exits."
        />
      )}

      <GameScoreGuideCard config={config} />
    </div>
  );
}
