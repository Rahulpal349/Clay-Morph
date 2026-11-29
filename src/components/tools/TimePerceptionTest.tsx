"use client";

import { useEffect, useRef, useState } from "react";
import { Play, Square, Timer } from "lucide-react";
import { GAMES_CONFIG, type CelebrationStyle, type SurpriseEventConfig } from "@/config/games.config";
import {
  type ComputedScoreResult,
  evaluateTimePerceptionScore,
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

const SCORED_ROUNDS = 3;

export default function TimePerceptionTest() {
  const config = GAMES_CONFIG["time-perception-test"];
  const { surprisesOn, setSurprisesOn, soundOn, setSoundOn } = useGamePreferences();

  const [phase, setPhase] = useState<"intro" | "ready" | "running" | "stopped" | "results">("intro");
  const [isPractice, setIsPractice] = useState(true);
  const [elapsedLiveMs, setElapsedLiveMs] = useState(0);
  const [roundsActualMs, setRoundsActualMs] = useState<number[]>([]);
  const [lastActualMs, setLastActualMs] = useState<number | null>(null);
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

  const startPerfRef = useRef<number>(0);
  const rafRef = useRef<number | null>(null);

  const stopLoop = () => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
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
      stopLoop();
    };
  }, [config.id]);

  const targetMs = isPractice ? 3000 : 10000;
  const hideCutoffMs = isPractice
    ? 1000
    : activeEvent?.id === "early-veil-twist" && surprisesOn
      ? 1200
      : 2000;
  const clockHidden = phase === "running" && elapsedLiveMs >= hideCutoffMs;

  const startClock = () => {
    stopLoop();
    startPerfRef.current = performance.now();
    setElapsedLiveMs(0);
    setPhase("running");
    playOptionalChime(587, 0.08);

    const tick = () => {
      const nowElapsed = Math.round(performance.now() - startPerfRef.current);
      setElapsedLiveMs(nowElapsed);
      rafRef.current = window.requestAnimationFrame(tick);
    };
    rafRef.current = window.requestAnimationFrame(tick);
  };

  const stopClock = () => {
    if (phase !== "running") return;
    stopLoop();
    const finalMs = Math.max(100, Math.round(performance.now() - startPerfRef.current));
    setLastActualMs(finalMs);
    playOptionalChime(740, 0.14);

    if (isPractice) {
      setPhase("stopped");
      return;
    }

    const nextRounds = [...roundsActualMs, finalMs];
    setRoundsActualMs(nextRounds);
    if (nextRounds.length >= SCORED_ROUNDS) {
      const evalRes = evaluateTimePerceptionScore(nextRounds);
      const msg = drawNonRepeatingResultMessage(config.id, evalRes.tier);
      const celeb = pickNextCelebration();

      const badgeIds = [...checkContextualEasterEggs().badgeIds];
      if (nextRounds.some((ms) => Math.abs(ms - 10000) <= 150)) {
        badgeIds.push("bullseye-100ms");
      }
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
    } else {
      setPhase("stopped");
    }
  };

  const startPractice = () => {
    setIsPractice(true);
    setActiveEvent(null);
    setLastActualMs(null);
    setPhase("ready");
  };

  const startScoredSet = () => {
    setIsPractice(false);
    setRoundsActualMs([]);
    setLastActualMs(null);
    setResultBundle(null);
    setActiveEvent(rollSurpriseEvent(config.id, surprisesOn));
    setPhase("ready");
  };

  const prepareNextScoredRound = () => {
    setActiveEvent(rollSurpriseEvent(config.id, surprisesOn));
    setLastActualMs(null);
    setPhase("ready");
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
          <h2 className="text-2xl font-black text-[#1E1B3A] dark:text-white">
            Blind 10.000s Time Perception Challenge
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
            <ClayButton variant="secondary" onClick={startPractice}>
              Practice 3.0s Blind Run
            </ClayButton>
            <ClayButton onClick={startScoredSet} withArrow>
              <span className="inline-flex items-center gap-1.5">
                <Play className="h-4 w-4" aria-hidden="true" />
                <span>Start 3-Round 10s Test</span>
              </span>
            </ClayButton>
          </div>
        </ClayCard>
      )}

      {(phase === "ready" || phase === "running" || phase === "stopped") && (
        <ClayCard className="mx-auto max-w-xl space-y-5 text-center">
          <div className="flex items-center justify-between text-xs font-extrabold">
            <span className="rounded-full bg-[#ECE8FF] px-3 py-1 text-[#5537DF] dark:bg-[#2E2759] dark:text-[#C4B5FD]">
              {isPractice
                ? "Practice Target: 3.000 s"
                : `Round ${roundsActualMs.length + (phase === "stopped" ? 0 : 1)} of ${SCORED_ROUNDS} • Target: 10.000 s`}
            </span>
            <span className="text-[#5E597B] dark:text-[#B4AED6]">
              Hides after {(hideCutoffMs / 1000).toFixed(1)}s
            </span>
          </div>

          {activeEvent && surprisesOn && !isPractice && (
            <div className="animate-clay-reveal rounded-2xl border border-[#F59E0B]/30 bg-[#FFF8E6] px-3 py-2 text-xs font-extrabold text-[#B45309] dark:bg-[#3A2D16] dark:text-[#FDE047]">
              {activeEvent.notice}
            </div>
          )}

          <div className="flex min-h-48 flex-col items-center justify-center rounded-3xl bg-gradient-to-br from-[#F4F0FF] to-[#E6DDFF] p-6 dark:from-[#2A2350] dark:to-[#1F193C]">
            {phase === "ready" && (
              <>
                <Timer className="h-12 w-12 text-[#5537DF] dark:text-[#C4B5FD]" aria-hidden="true" />
                <p className="mt-3 text-3xl font-black text-[#1E1B3A] tabular-nums dark:text-white">
                  Target: {(targetMs / 1000).toFixed(1)}s
                </p>
                <p className="mt-1 text-xs font-bold text-[#5E597B] dark:text-[#B4AED6]">
                  Press Start, keep steady mental rhythm, and hit Stop cleanly!
                </p>
              </>
            )}

            {phase === "running" && (
              <>
                <p className="text-5xl font-black text-[#1E1B3A] tabular-nums sm:text-6xl dark:text-white">
                  {clockHidden ? "??.?? s" : `${(elapsedLiveMs / 1000).toFixed(2)} s`}
                </p>
                <p className="mt-2 text-xs font-bold text-[#5537DF] dark:text-[#C4B5FD]">
                  {clockHidden
                    ? "🙈 Clock hidden! Trust your internal count…"
                    : "Visual pace guide active — hiding soon!"}
                </p>
              </>
            )}

            {phase === "stopped" && lastActualMs !== null && (
              <div className="animate-tile-pop space-y-2">
                <p className="text-4xl font-black text-[#1E1B3A] tabular-nums sm:text-5xl dark:text-white">
                  {(lastActualMs / 1000).toFixed(3)} s
                </p>
                <p className="text-sm font-black text-[#5537DF] dark:text-[#C4B5FD]">
                  Offset: {lastActualMs - targetMs >= 0 ? "+" : ""}
                  {lastActualMs - targetMs} ms from {(targetMs / 1000).toFixed(1)}s
                </p>
              </div>
            )}
          </div>

          {phase === "ready" && (
            <ClayButton onClick={startClock} className="w-full" withArrow>
              Start Clock
            </ClayButton>
          )}
          {phase === "running" && (
            <ClayButton onClick={stopClock} className="w-full">
              <span className="inline-flex items-center gap-2">
                <Square className="h-4 w-4 fill-current" aria-hidden="true" />
                <span>Stop at {(targetMs / 1000).toFixed(1)} Seconds!</span>
              </span>
            </ClayButton>
          )}
          {phase === "stopped" && (
            isPractice ? (
              <ClayButton onClick={startScoredSet} className="w-full" withArrow>
                Practice Complete — Begin 10.0s Scored Test
              </ClayButton>
            ) : (
              <ClayButton onClick={prepareNextScoredRound} className="w-full" withArrow>
                Next 10s Round ({roundsActualMs.length + 1}/{SCORED_ROUNDS})
              </ClayButton>
            )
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
          onPlayAgain={startScoredSet}
        />
      )}

      <GameScoreGuideCard config={config} />
    </div>
  );
}
