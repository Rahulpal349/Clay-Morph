"use client";

import { useEffect, useState } from "react";
import { Eye, Play } from "lucide-react";
import { GAMES_CONFIG, type CelebrationStyle, type SurpriseEventConfig } from "@/config/games.config";
import {
  type AstigmatismReport,
  type ComputedScoreResult,
  evaluateAstigmatismScore,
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

const SPOKES = Array.from({ length: 12 }, (_, idx) => {
  const angleDeg = idx * 15;
  const rad = (angleDeg * Math.PI) / 180;
  const rInner = 26;
  const rOuter = 114;
  return {
    idx,
    clockLabel: `${idx === 0 ? 12 : idx}:00 / ${idx + 6 > 12 ? idx - 6 : idx + 6}:00`,
    x1: 130 + Math.sin(rad) * rInner,
    y1: 130 - Math.cos(rad) * rInner,
    x2: 130 + Math.sin(rad) * rOuter,
    y2: 130 - Math.cos(rad) * rOuter,
    xOpposite1: 130 - Math.sin(rad) * rInner,
    yOpposite1: 130 + Math.cos(rad) * rInner,
    xOpposite2: 130 - Math.sin(rad) * rOuter,
    yOpposite2: 130 + Math.cos(rad) * rOuter,
  };
});

export default function AstigmatismTest() {
  const config = GAMES_CONFIG["astigmatism-test"];
  const { surprisesOn, setSurprisesOn, soundOn, setSoundOn } = useGamePreferences();

  const [phase, setPhase] = useState<"intro" | "practice" | "left" | "right" | "results">("intro");
  const [practiceDone, setPracticeDone] = useState(false);
  const [leftReport, setLeftReport] = useState<AstigmatismReport | null>(null);
  const [selectedAxis, setSelectedAxis] = useState("None");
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

  const startDialTest = () => {
    setLeftReport(null);
    setSelectedAxis("None");
    setResultBundle(null);
    setActiveEvent(rollSurpriseEvent(config.id, surprisesOn));
    setPhase("left");
    playOptionalChime(587);
  };

  const submitEye = (report: AstigmatismReport) => {
    if (phase === "left") {
      setLeftReport(report);
      setPhase("right");
      playOptionalChime(640, 0.08);
      return;
    }
    if (phase === "right" && leftReport) {
      const evalRes = evaluateAstigmatismScore(leftReport, report, selectedAxis);
      const msg = drawNonRepeatingResultMessage(config.id, evalRes.tier);
      const celeb = pickNextCelebration();

      const badgeIds = [...checkContextualEasterEggs().badgeIds, "dial-balanced"];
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
            12-Spoke Radial Astigmatism Dial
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
            <ClayButton variant="secondary" onClick={() => { setPracticeDone(false); setPhase("practice"); }}>
              <span className="inline-flex items-center gap-1.5">
                <Eye className="h-4 w-4" aria-hidden="true" />
                <span>Practice Baseline</span>
              </span>
            </ClayButton>
            <ClayButton onClick={startDialTest} withArrow>
              <span className="inline-flex items-center gap-1.5">
                <Play className="h-4 w-4" aria-hidden="true" />
                <span>Start Left &amp; Right Dial</span>
              </span>
            </ClayButton>
          </div>
        </ClayCard>
      )}

      {phase === "practice" && (
        <ClayCard className="mx-auto max-w-2xl space-y-5 text-center">
          <span className="rounded-full bg-[#ECE8FF] px-3 py-1 text-xs font-extrabold text-[#5537DF] dark:bg-[#2E2759] dark:text-[#C4B5FD]">
            Practice Calibration (Un-scored)
          </span>
          <div className="mx-auto flex h-44 w-44 items-center justify-center rounded-full bg-white p-4 shadow-inner dark:bg-[#191632]">
            <svg viewBox="0 0 120 120" className="h-full w-full text-[#1E1B3A] dark:text-white">
              <line x1="60" y1="15" x2="60" y2="105" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              <line x1="15" y1="60" x2="105" y2="60" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
            </svg>
          </div>
          <p className="text-xs font-bold text-[#5E597B] dark:text-[#B4AED6]">
            {config.practiceDescription} Notice how the vertical &amp; horizontal lines share identical blackness.
          </p>
          {!practiceDone ? (
            <ClayButton onClick={() => setPracticeDone(true)} variant="secondary">
              Both Practice Bars Look Clear
            </ClayButton>
          ) : (
            <ClayButton onClick={startDialTest} withArrow>
              Start Scored Dial Test (Left Eye First)
            </ClayButton>
          )}
        </ClayCard>
      )}

      {(phase === "left" || phase === "right") && (
        <ClayCard className="mx-auto max-w-2xl space-y-5 text-center">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold">
            <span className="rounded-full bg-[#ECE8FF] px-3 py-1 text-[#5537DF] dark:bg-[#2E2759] dark:text-[#C4B5FD]">
              {phase === "left" ? "Step 1/2: LEFT EYE (Cover Right Eye)" : "Step 2/2: RIGHT EYE (Cover Left Eye)"}
            </span>
            <span className="text-[#5E597B] dark:text-[#B4AED6]">Keep head level (~50 cm away)</span>
          </div>

          {activeEvent && surprisesOn && (
            <div className="animate-clay-reveal rounded-2xl border border-[#7C5CFC]/20 bg-[#F4F0FF] px-3.5 py-2 text-xs font-extrabold text-[#5537DF] dark:bg-[#2E2759] dark:text-[#C4B5FD]">
              {activeEvent.notice}
            </div>
          )}

          {/* Crisp 12-Spoke Uniform Radial Astigmatism Fan */}
          <div className="mx-auto w-64 sm:w-72">
            <svg viewBox="0 0 260 260" role="img" aria-label="12-spoke astigmatism dial" className="w-full rounded-full bg-white p-2 shadow-inner dark:bg-[#191632]">
              {SPOKES.map((s) => (
                <g key={s.idx} className="text-[#1E1B3A] dark:text-white">
                  <line x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
                  <line x1={s.xOpposite1} y1={s.yOpposite1} x2={s.xOpposite2} y2={s.yOpposite2} stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
                </g>
              ))}
              <circle cx="130" cy="130" r="6" fill="#6D4AF6" />
            </svg>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-extrabold text-[#1E1B3A] dark:text-white">
              Optional: did any spoke angle stand out darker/sharper? (e.g. Vertical 12–6 or Diagonal)
            </p>
            <div className="flex flex-wrap justify-center gap-1.5">
              {["None", "12–6 (Vertical)", "3–9 (Horizontal)", "1–7 / 2–8 Diagonal", "4–10 / 5–11 Diagonal"].map((ax) => (
                <button
                  key={ax}
                  type="button"
                  onClick={() => setSelectedAxis(ax)}
                  className={`min-h-8 cursor-pointer rounded-full px-3 py-1 text-[11px] font-extrabold ${
                    selectedAxis === ax
                      ? "bg-[#6D4AF6] text-white"
                      : "bg-[#F4F1FF] text-[#4F4A6D] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
                  }`}
                >
                  {ax}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-3">
            {(
              [
                { id: "uniform", label: "All Lines Equally Sharp & Dark" },
                { id: "slight", label: "Slightly Darker in One Angle" },
                { id: "clear", label: "Clearly Darker / Sharper on One Axis" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => submitEye(opt.id)}
                className="clay-card-interactive min-h-14 cursor-pointer rounded-2xl border border-[#7C5CFC]/15 bg-[#F8F6FF] px-3 py-2 text-xs font-black text-[#1E1B3A] active:scale-95 dark:border-[#A78BFA]/20 dark:bg-[#1B1735] dark:text-white"
              >
                {opt.label}
              </button>
            ))}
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
          onPlayAgain={startDialTest}
          extraNote="Cylindrical optical blur can only be quantified accurately by an eye-care specialist."
        />
      )}

      <GameScoreGuideCard config={config} />
    </div>
  );
}
