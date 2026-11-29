"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Play, RotateCcw, Zap } from "lucide-react";
import {
  GAMES_CONFIG,
  type CelebrationStyle,
  type SurpriseEventConfig,
} from "@/config/games.config";
import { cryptoRandomInt } from "@/lib/engines/random";
import {
  type ComputedScoreResult,
  evaluateReactionScore,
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

type ScreenPhase = "intro" | "waiting" | "go" | "too-soon" | "round-hit" | "summary";

const TOTAL_SCORED_ROUNDS = 5;

export default function ReactionTimeTest() {
  const config = GAMES_CONFIG["reaction-time-test"];
  const { surprisesOn, setSurprisesOn, soundOn, setSoundOn } = useGamePreferences();

  const [isPractice, setIsPractice] = useState(true);
  const [practiceDone, setPracticeDone] = useState(false);
  const [phase, setPhase] = useState<ScreenPhase>("intro");
  const [attempts, setAttempts] = useState<number[]>([]);
  const [falseStarts, setFalseStarts] = useState(0);
  const [lastMs, setLastMs] = useState<number | null>(null);
  const [activeEvent, setActiveEvent] = useState<SurpriseEventConfig | null>(null);
  const [dailyChallenge, setDailyChallenge] = useState(config.dailyChallenges[0]);
  const [easterGreeting, setEasterGreeting] = useState<string | null>(null);

  const [summaryBundle, setSummaryBundle] = useState<{
    computed: ComputedScoreResult;
    message: string;
    celebration: CelebrationStyle;
    newlyUnlocked: ReturnType<typeof unlockBadges>["newlyUnlocked"];
    allBadges: ReturnType<typeof unlockBadges>["allUnlocked"];
    localScores: ReturnType<typeof getRealLocalScores>;
  } | null>(null);

  const timerRef = useRef<number | null>(null);
  const startPerfRef = useRef<number>(0);

  const clearWaitTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      setDailyChallenge(getDailyChallenge(config.id).challenge);
      const eggs = checkContextualEasterEggs();
      if (eggs.greeting) setEasterGreeting(eggs.greeting);
    });
    return () => {
      window.cancelAnimationFrame(raf);
      clearWaitTimer();
    };
  }, [config.id]);

  // Secret shortcut Easter Egg: Shift+S unlocks Code Breaker badge
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.shiftKey && e.key.toUpperCase() === "S") {
        const res = unlockBadges(config.id, ["secret-combo"]);
        if (res.newlyUnlocked.length > 0) {
          setEasterGreeting("🕵️ Hidden Combo (Shift+S) spotted! Code Breaker badge unlocked!");
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [config.id]);

  const beginWaitRound = useCallback(
    (practiceMode: boolean) => {
      clearWaitTimer();
      setIsPractice(practiceMode);
      const ev = practiceMode ? null : rollSurpriseEvent(config.id, surprisesOn);
      setActiveEvent(ev);
      setPhase("waiting");

      // Fair random delay via Web Crypto (1.3s to 4.2s)
      const delayMs = cryptoRandomInt(1300, 4200);
      timerRef.current = window.setTimeout(() => {
        startPerfRef.current = performance.now();
        setPhase("go");
        timerRef.current = null;
        playOptionalChime(880, 0.08);
      }, delayMs);
    },
    [config.id, surprisesOn]
  );

  const startScoredSet = useCallback(() => {
    clearWaitTimer();
    setAttempts([]);
    setFalseStarts(0);
    setLastMs(null);
    setSummaryBundle(null);
    beginWaitRound(false);
  }, [beginWaitRound]);

  const finalizeSet = useCallback(
    (finalAttempts: number[], totalFalseStarts: number) => {
      const evalRes = evaluateReactionScore(finalAttempts, totalFalseStarts);
      const msg = drawNonRepeatingResultMessage(config.id, evalRes.tier);
      const celeb = pickNextCelebration();

      const badgeIds: string[] = [...checkContextualEasterEggs().badgeIds];
      if (Math.min(...finalAttempts) < 200) badgeIds.push("sub-200-cheetah");
      if (totalFalseStarts === 0) badgeIds.push("clean-5-set");
      if (activeEvent?.rarity === "rare") badgeIds.push("rare-visitor");
      if (incrementSessionStreak() >= 5) badgeIds.push("perfect-streak-5");

      const badgeRes = unlockBadges(config.id, badgeIds);
      const savedScores = saveRealLocalScore(
        config.id,
        {
          score: evalRes.primaryScore,
          label: evalRes.displayValue,
          timestamp: Date.now(),
        },
        false
      );

      setSummaryBundle({
        computed: evalRes,
        message: msg,
        celebration: celeb,
        newlyUnlocked: badgeRes.newlyUnlocked,
        allBadges: badgeRes.allUnlocked,
        localScores: savedScores,
      });
      setPhase("summary");
      playOptionalChime(740, 0.22);
    },
    [config.id, activeEvent]
  );

  const handlePadTrigger = useCallback(() => {
    if (phase === "intro") {
      beginWaitRound(true);
      return;
    }
    if (phase === "waiting") {
      clearWaitTimer();
      if (!isPractice) {
        setFalseStarts((f) => f + 1);
      }
      setPhase("too-soon");
      playOptionalChime(240, 0.14);
      return;
    }
    if (phase === "too-soon") {
      beginWaitRound(isPractice);
      return;
    }
    if (phase === "go") {
      const elapsed = Math.max(1, Math.round(performance.now() - startPerfRef.current));
      setLastMs(elapsed);
      playOptionalChime(660, 0.1);

      if (isPractice) {
        setPracticeDone(true);
        setPhase("round-hit");
        return;
      }

      const nextAttempts = [...attempts, elapsed];
      setAttempts(nextAttempts);
      if (nextAttempts.length >= TOTAL_SCORED_ROUNDS) {
        finalizeSet(nextAttempts, falseStarts);
      } else {
        setPhase("round-hit");
      }
      return;
    }
    if (phase === "round-hit") {
      if (isPractice) {
        startScoredSet();
      } else {
        beginWaitRound(false);
      }
    }
  }, [phase, isPractice, attempts, falseStarts, beginWaitRound, startScoredSet, finalizeSet]);

  const isColorFlip = activeEvent?.id === "color-flip-signal";

  const padStyle =
    phase === "waiting"
      ? "bg-gradient-to-br from-[#F43F5E] to-[#BE123C] text-white"
      : phase === "go"
        ? isColorFlip
          ? "bg-gradient-to-br from-[#06B6D4] to-[#0284C7] text-white scale-[1.01]"
          : "bg-gradient-to-br from-[#22C55E] to-[#15803D] text-white scale-[1.01]"
        : phase === "too-soon"
          ? "animate-clay-shake bg-gradient-to-br from-[#F97316] to-[#C2410C] text-white"
          : "bg-gradient-to-br from-[#8B6DFF] to-[#6341EC] text-white";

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
            setEasterGreeting("🕵️ Hidden Secret Tap! Code Breaker badge unlocked!");
          }
        }}
        easterGreeting={easterGreeting}
      />

      {phase !== "summary" ? (
        <ClayCard className="mx-auto max-w-2xl space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold">
            <span className="rounded-full bg-[#ECE8FF] px-3 py-1 text-[#5537DF] dark:bg-[#2E2759] dark:text-[#C4B5FD]">
              {isPractice
                ? practiceDone
                  ? "Practice Done • Ready for Scored Set"
                  : "Practice Round (Un-scored)"
                : `Scored Round ${Math.min(attempts.length + (phase === "round-hit" ? 0 : 1), TOTAL_SCORED_ROUNDS)} of ${TOTAL_SCORED_ROUNDS}`}
            </span>

            <div className="flex items-center gap-2">
              {isPractice && (
                <ClayButton size="sm" variant="secondary" onClick={startScoredSet}>
                  Skip to 5-Round Set
                </ClayButton>
              )}
              {!isPractice && (
                <button
                  type="button"
                  onClick={startScoredSet}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#F4F1FF] px-3 py-1 text-xs font-extrabold text-[#5E597B] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  <span>Restart Set</span>
                </button>
              )}
            </div>
          </div>

          {activeEvent && surprisesOn && (
            <div className="animate-clay-reveal rounded-2xl border border-[#F59E0B]/30 bg-[#FFF8E6] px-3.5 py-2 text-xs font-extrabold text-[#92400E] dark:bg-[#3A2D16] dark:text-[#FDE047]">
              {activeEvent.notice}
            </div>
          )}

          <button
            type="button"
            onPointerDown={handlePadTrigger}
            onKeyDown={(e) => {
              if (e.key === " " || e.key === "Enter") {
                e.preventDefault();
                handlePadTrigger();
              }
            }}
            className={`flex min-h-64 w-full cursor-pointer flex-col items-center justify-center rounded-3xl p-6 text-center shadow-lg transition-all select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7C5CFC] ${padStyle}`}
          >
            {phase === "intro" && (
              <>
                <Zap className="h-12 w-12" aria-hidden="true" />
                <p className="mt-3 text-2xl font-black">Tap for Practice Round First</p>
                <p className="mt-1 max-w-md text-sm font-semibold text-white/90">
                  {config.practiceDescription} (Or press Space / Enter)
                </p>
              </>
            )}

            {phase === "waiting" && (
              <>
                <p className="animate-pulse text-3xl font-black">
                  {isColorFlip ? "Wait for Cyan…" : "Wait for Green…"}
                </p>
                <p className="mt-1 text-sm font-bold text-white/90">
                  Early clicks count as False Starts and won&apos;t skew your average!
                </p>
              </>
            )}

            {phase === "go" && (
              <p className="animate-tile-pop text-5xl font-black tracking-wide">
                TAP NOW!
              </p>
            )}

            {phase === "too-soon" && (
              <>
                <p className="text-3xl font-black">Too Soon! (False Start)</p>
                <p className="mt-1 text-sm font-bold text-white/90">
                  Wait for the signal flash. Tap to retry cleanly.
                </p>
              </>
            )}

            {phase === "round-hit" && lastMs !== null && (
              <div className="animate-tile-pop space-y-2">
                <p className="text-5xl font-black tabular-nums">{lastMs} ms</p>
                <p className="text-sm font-bold text-white/90">
                  {isPractice ? (
                    <span className="inline-flex items-center gap-1.5">
                      <Play className="h-3.5 w-3.5" aria-hidden="true" />
                      Great practice tap! Click or press Space to start 5 scored rounds.
                    </span>
                  ) : (
                    `Tap for Round ${attempts.length + 1} of ${TOTAL_SCORED_ROUNDS}`
                  )}
                </p>
              </div>
            )}
          </button>

          {!isPractice && attempts.length > 0 && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#F8F6FF] p-3 text-xs font-extrabold dark:bg-[#1B1735]">
              <div className="flex flex-wrap gap-2">
                {attempts.map((ms, idx) => (
                  <span
                    key={idx}
                    className="rounded-full bg-white px-2.5 py-1 text-[#1E1B3A] shadow-xs tabular-nums dark:bg-[#252046] dark:text-white"
                  >
                    R{idx + 1}: {ms} ms
                  </span>
                ))}
              </div>
              <span className="text-[#5E597B] dark:text-[#B4AED6]">
                False starts discarded: {falseStarts}
              </span>
            </div>
          )}
        </ClayCard>
      ) : (
        summaryBundle && (
          <GameResultCard
            config={config}
            computed={summaryBundle.computed}
            surpriseMessage={summaryBundle.message}
            celebration={summaryBundle.celebration}
            surprisesOn={surprisesOn}
            newlyUnlocked={summaryBundle.newlyUnlocked}
            allBadges={summaryBundle.allBadges}
            localScores={summaryBundle.localScores}
            onPlayAgain={startScoredSet}
          />
        )
      )}

      <GameScoreGuideCard config={config} />
    </div>
  );
}
