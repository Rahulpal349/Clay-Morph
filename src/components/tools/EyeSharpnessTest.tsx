"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Eye, Play } from "lucide-react";
import { GAMES_CONFIG, type CelebrationStyle, type SurpriseEventConfig } from "@/config/games.config";
import { cryptoRandomInt } from "@/lib/engines/random";
import {
  type ComputedScoreResult,
  evaluateEyeSharpnessScore,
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

type Dir = "right" | "down" | "left" | "up";

const DIR_ROTATION: Record<Dir, number> = {
  right: 0,
  down: 90,
  left: 180,
  up: 270,
};

const DIRS: Dir[] = ["right", "down", "left", "up"];

const SNELLEN_ROWS = [
  { snellen: "6/60", sizePx: 72, weight: 1 },
  { snellen: "6/36", sizePx: 54, weight: 1 },
  { snellen: "6/24", sizePx: 40, weight: 2 },
  { snellen: "6/18", sizePx: 30, weight: 2 },
  { snellen: "6/12", sizePx: 22, weight: 3 },
  { snellen: "6/9", sizePx: 15, weight: 3 },
  { snellen: "6/6", sizePx: 11, weight: 4 },
];

function pickNewDirection(avoid?: Dir): Dir {
  let d = DIRS[cryptoRandomInt(0, 3)];
  if (avoid && d === avoid) {
    d = DIRS[(DIRS.indexOf(d) + 1 + cryptoRandomInt(0, 2)) % 4];
  }
  return d;
}

function TumblingESvg({ sizePx, dir }: { sizePx: number; dir: Dir }) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={sizePx}
      height={sizePx}
      aria-label="Tumbling E optotype"
      style={{ transform: `rotate(${DIR_ROTATION[dir]}deg)` }}
      className="mx-auto text-[#1E1B3A] transition-transform duration-150 dark:text-white"
    >
      {/* Standard 5x5 grid Snellen E proportions opening to the RIGHT at 0 deg */}
      <rect x="0" y="0" width="20" height="100" fill="currentColor" />
      <rect x="20" y="0" width="80" height="20" fill="currentColor" />
      <rect x="20" y="40" width="80" height="20" fill="currentColor" />
      <rect x="20" y="80" width="80" height="20" fill="currentColor" />
    </svg>
  );
}

export default function EyeSharpnessTest() {
  const config = GAMES_CONFIG["eye-sharpness-test"];
  const { surprisesOn, setSurprisesOn, soundOn, setSoundOn } = useGamePreferences();

  const [eyeTested, setEyeTested] = useState<"both" | "left" | "right">("both");
  const [phase, setPhase] = useState<"intro" | "practice" | "testing" | "results">("intro");
  const [rowIdx, setRowIdx] = useState(0);
  const [targetDir, setTargetDir] = useState<Dir>("right");
  const [practiceFeedback, setPracticeFeedback] = useState<string | null>(null);
  const [rowResults, setRowResults] = useState<
    Array<{ snellen: string; correct: boolean; weight: number }>
  >([]);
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

  const startScoredTest = () => {
    setRowIdx(0);
    setRowResults([]);
    setResultBundle(null);
    setTargetDir(pickNewDirection());
    setActiveEvent(rollSurpriseEvent(config.id, surprisesOn));
    setPhase("testing");
    playOptionalChime(587);
  };

  const handleDirectionPick = (picked: Dir | "blur") => {
    if (phase === "practice") {
      setPracticeFeedback(
        picked === targetDir
          ? "✅ Correct! You spotted the E opening cleanly."
          : `ℹ️ That Practice E opened ${targetDir.toUpperCase()} — ready to begin the scaled rows?`
      );
      return;
    }
    if (phase !== "testing") return;

    const currentRow = SNELLEN_ROWS[rowIdx];
    const ok = picked === targetDir;
    playOptionalChime(ok ? 660 : 380, 0.08);

    const nextResults = [
      ...rowResults,
      { snellen: currentRow.snellen, correct: ok, weight: currentRow.weight },
    ];
    setRowResults(nextResults);

    if (rowIdx + 1 >= SNELLEN_ROWS.length) {
      const evalRes = evaluateEyeSharpnessScore(nextResults, eyeTested);
      const msg = drawNonRepeatingResultMessage(config.id, evalRes.tier);
      const celeb = pickNextCelebration();

      const badgeIds = [...checkContextualEasterEggs().badgeIds];
      if (evalRes.primaryScore === 100) badgeIds.push("snellen-pro");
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
    } else {
      setRowIdx((r) => r + 1);
      setTargetDir(pickNewDirection(targetDir));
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
            Snellen Tumbling-E Acuity Check
          </h2>

          <div className="flex flex-wrap justify-center gap-2">
            {(
              [
                { id: "both", label: "Both Eyes" },
                { id: "left", label: "Left Eye (Cover Right)" },
                { id: "right", label: "Right Eye (Cover Left)" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setEyeTested(opt.id)}
                className={`min-h-10 cursor-pointer rounded-full px-3.5 py-1 text-xs font-extrabold ${
                  eyeTested === opt.id
                    ? "bg-[#6D4AF6] text-white"
                    : "bg-[#F4F1FF] text-[#4F4A6D] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <ul className="mx-auto max-w-md space-y-2 text-left text-xs font-bold text-[#5E597B] dark:text-[#B4AED6]">
            {config.rules.map((r, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-[#5537DF] dark:text-[#C4B5FD]">{i + 1}.</span>
                <span>{r}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap justify-center gap-3">
            <ClayButton
              variant="secondary"
              onClick={() => {
                setPracticeFeedback(null);
                setTargetDir("up");
                setPhase("practice");
              }}
            >
              <span className="inline-flex items-center gap-1.5">
                <Eye className="h-4 w-4" aria-hidden="true" />
                <span>Start Practice Row</span>
              </span>
            </ClayButton>
            <ClayButton onClick={startScoredTest} withArrow>
              <span className="inline-flex items-center gap-1.5">
                <Play className="h-4 w-4" aria-hidden="true" />
                <span>Start 7-Row Check</span>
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
                ? "Practice Optotype (Un-scored)"
                : `Row ${rowIdx + 1} of ${SNELLEN_ROWS.length} • ${SNELLEN_ROWS[rowIdx].snellen}`}
            </span>
            <span className="text-[#5E597B] dark:text-[#B4AED6]">
              Testing: {eyeTested === "both" ? "Both Eyes" : eyeTested === "left" ? "Left Eye" : "Right Eye"}
            </span>
          </div>

          {activeEvent && surprisesOn && phase === "testing" && (
            <div className="animate-clay-reveal rounded-2xl border border-[#7C5CFC]/20 bg-[#F4F0FF] px-3.5 py-2 text-xs font-extrabold text-[#5537DF] dark:bg-[#2E2759] dark:text-[#C4B5FD]">
              {activeEvent.notice}
            </div>
          )}

          <div className="flex min-h-44 items-center justify-center rounded-3xl bg-white p-6 shadow-inner dark:bg-[#191632]">
            <TumblingESvg
              sizePx={phase === "practice" ? 76 : SNELLEN_ROWS[rowIdx].sizePx}
              dir={targetDir}
            />
          </div>

          <p className="text-xs font-bold text-[#5E597B] dark:text-[#B4AED6]">
            Which way do the three arms of the &ldquo;E&rdquo; point?
          </p>

          <div className="mx-auto grid max-w-sm grid-cols-2 gap-2.5 sm:grid-cols-4">
            {(
              [
                { id: "up", label: "Up", icon: ArrowUp },
                { id: "down", label: "Down", icon: ArrowDown },
                { id: "left", label: "Left", icon: ArrowLeft },
                { id: "right", label: "Right", icon: ArrowRight },
              ] as const
            ).map((btn) => {
              const Icon = btn.icon;
              return (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => handleDirectionPick(btn.id)}
                  className="clay-card-interactive flex min-h-12 cursor-pointer items-center justify-center gap-1.5 rounded-2xl border border-[#7C5CFC]/15 bg-[#F8F6FF] px-3 py-2 text-xs font-black text-[#1E1B3A] active:scale-95 dark:border-[#A78BFA]/20 dark:bg-[#1B1735] dark:text-white"
                >
                  <Icon className="h-4 w-4 text-[#5537DF] dark:text-[#C4B5FD]" aria-hidden="true" />
                  <span>{btn.label}</span>
                </button>
              );
            })}
          </div>

          {phase === "testing" && (
            <button
              type="button"
              onClick={() => handleDirectionPick("blur")}
              className="cursor-pointer rounded-full bg-[#F4F1FF] px-4 py-1.5 text-xs font-extrabold text-[#5E597B] hover:text-[#1E1B3A] dark:bg-[#2A244D] dark:text-[#B4AED6]"
            >
              Can&apos;t Tell Clearly (Blurry)
            </button>
          )}

          {phase === "practice" && practiceFeedback && (
            <div className="animate-tile-pop space-y-3 rounded-2xl bg-[#E4F8EC] p-4 dark:bg-[#1D3E2E]">
              <p className="text-sm font-black text-[#15803D] dark:text-[#86EFAC]">
                {practiceFeedback}
              </p>
              <ClayButton onClick={startScoredTest} withArrow>
                Begin 7-Row Scored Test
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
          onPlayAgain={startScoredTest}
          extraNote="Remember: true refractive prescriptions can only be measured in person by a licensed optometrist."
        />
      )}

      <GameScoreGuideCard config={config} />
    </div>
  );
}
