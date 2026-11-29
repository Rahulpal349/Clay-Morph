"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Play, Sparkles } from "lucide-react";
import { GAMES_CONFIG, type CelebrationStyle, type SurpriseEventConfig } from "@/config/games.config";
import { cryptoRandomInt } from "@/lib/engines/random";
import {
  type ComputedScoreResult,
  evaluateSequenceMemoryScore,
  getRealLocalScores,
  nowPerfMs,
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

const TONE_SCALE = [440, 493.88, 523.25, 587.33, 659.25, 698.46, 783.99, 880, 987.77];

export default function SequenceMemoryTest() {
  const config = GAMES_CONFIG["sequence-memory-test"];
  const { surprisesOn, setSurprisesOn, soundOn, setSoundOn } = useGamePreferences();

  const [phase, setPhase] = useState<"intro" | "playback" | "player" | "practice-ok" | "results">("intro");
  const [isPractice, setIsPractice] = useState(true);
  const [sequence, setSequence] = useState<number[]>([]);
  const [userStep, setUserStep] = useState(0);
  const [litCell, setLitCell] = useState<number | null>(null);
  const [maxCleared, setMaxCleared] = useState(0);
  const [bonusPts, setBonusPts] = useState(0);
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

  const timersRef = useRef<number[]>([]);
  const tapStartsRef = useRef<number>(0);
  const tapDeltasRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      setDailyChallenge(getDailyChallenge(config.id).challenge);
      const eggs = checkContextualEasterEggs();
      if (eggs.greeting) setEasterGreeting(eggs.greeting);
    });
    return () => {
      window.cancelAnimationFrame(raf);
      clearTimers();
    };
  }, [config.id]);

  const gridCount = !isPractice && sequence.length >= 6 ? 16 : 9;
  const gridColsClass = gridCount === 16 ? "grid-cols-4" : "grid-cols-3";

  const playSequence = useCallback((seq: number[]) => {
    clearTimers();
    setPhase("playback");
    setUserStep(0);

    const stepMs = Math.max(300, 560 - seq.length * 22);
    const holdMs = Math.round(stepMs * 0.55);

    seq.forEach((cell, i) => {
      const tOn = window.setTimeout(() => {
        setLitCell(cell);
        playOptionalChime(TONE_SCALE[cell % TONE_SCALE.length], 0.11);
      }, i * stepMs + 220);
      const tOff = window.setTimeout(() => setLitCell(null), i * stepMs + 220 + holdMs);
      timersRef.current.push(tOn, tOff);
    });

    const tDone = window.setTimeout(() => {
      tapStartsRef.current = performance.now();
      setPhase("player");
    }, seq.length * stepMs + 260);
    timersRef.current.push(tDone);
  }, []);

  const appendUniqueStep = (currentSeq: number[], totalCells: number) => {
    let nextCell = cryptoRandomInt(0, totalCells - 1);
    if (currentSeq.length > 0 && nextCell === currentSeq[currentSeq.length - 1]) {
      nextCell = (nextCell + 1 + cryptoRandomInt(0, totalCells - 2)) % totalCells;
    }
    return [...currentSeq, nextCell];
  };

  const startPractice = () => {
    setIsPractice(true);
    setActiveEvent(null);
    const seq = [cryptoRandomInt(0, 8)];
    const two = appendUniqueStep(seq, 9);
    setSequence(two);
    playSequence(two);
  };

  const startScored = () => {
    setIsPractice(false);
    setMaxCleared(0);
    setBonusPts(0);
    setResultBundle(null);
    tapDeltasRef.current = [];
    const ev = rollSurpriseEvent(config.id, surprisesOn);
    setActiveEvent(ev);
    const first = [cryptoRandomInt(0, 8)];
    setSequence(first);
    playSequence(first);
  };

  const finalizeRun = useCallback(
    (clearedLevel: number, earnedBonus: number) => {
      const avgTempo =
        tapDeltasRef.current.length > 0
          ? Math.round(
              tapDeltasRef.current.reduce((s, d) => s + d, 0) / tapDeltasRef.current.length
            )
          : 0;
      const evalRes = evaluateSequenceMemoryScore(clearedLevel, earnedBonus, avgTempo);
      const msg = drawNonRepeatingResultMessage(config.id, evalRes.tier);
      const celeb = pickNextCelebration();

      const badgeIds = [...checkContextualEasterEggs().badgeIds];
      if (clearedLevel >= 7) badgeIds.push("seq-master-7");
      if (activeEvent?.rarity === "rare") badgeIds.push("rare-visitor");
      if (incrementSessionStreak() >= 5) badgeIds.push("perfect-streak-5");

      const badgeRes = unlockBadges(config.id, badgeIds);
      const saved = saveRealLocalScore(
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
        localScores: saved,
      });
      setPhase("results");
      playOptionalChime(320, 0.18);
    },
    [config.id, activeEvent]
  );

  const handleTileTap = (cellIdx: number) => {
    if (phase !== "player") return;
    const now = nowPerfMs();
    tapDeltasRef.current.push(Math.round(now - tapStartsRef.current));
    tapStartsRef.current = now;

    setLitCell(cellIdx);
    playOptionalChime(TONE_SCALE[cellIdx % TONE_SCALE.length], 0.08);
    const tClr = window.setTimeout(() => setLitCell(null), 160);
    timersRef.current.push(tClr);

    if (sequence[userStep] !== cellIdx) {
      if (isPractice) {
        startPractice();
      } else {
        finalizeRun(maxCleared, bonusPts);
      }
      return;
    }

    const nextStep = userStep + 1;
    if (nextStep < sequence.length) {
      setUserStep(nextStep);
      return;
    }

    if (isPractice) {
      setPhase("practice-ok");
      return;
    }

    const completedLvl = sequence.length;
    setMaxCleared(completedLvl);
    const extra = activeEvent?.id === "golden-tile-seq" ? 50 : 0;
    const nextBonus = bonusPts + extra;
    setBonusPts(nextBonus);

    const nextCellsCount = completedLvl + 1 >= 6 ? 16 : 9;
    // When stepping onto 4x4 grid, map or fresh-append cleanly in new bounds
    const nextSeq =
      completedLvl + 1 === 6
        ? appendUniqueStep(sequence.map((c) => c % 16), 16)
        : appendUniqueStep(sequence, nextCellsCount);

    const nextEv = rollSurpriseEvent(config.id, surprisesOn);
    setActiveEvent(nextEv);
    setSequence(nextSeq);
    const tNext = window.setTimeout(() => playSequence(nextSeq), 480);
    timersRef.current.push(tNext);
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
            Adaptive Sequence Memory Test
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
              Practice 2-Step Round
            </ClayButton>
            <ClayButton onClick={startScored} withArrow>
              <span className="inline-flex items-center gap-1.5">
                <Play className="h-4 w-4" aria-hidden="true" />
                <span>Start Memory Run</span>
              </span>
            </ClayButton>
          </div>
        </ClayCard>
      )}

      {(phase === "playback" || phase === "player" || phase === "practice-ok") && (
        <ClayCard className="mx-auto max-w-md space-y-5 text-center">
          <div className="flex items-center justify-between text-xs font-extrabold">
            <span className="rounded-full bg-[#ECE8FF] px-3 py-1 text-[#5537DF] dark:bg-[#2E2759] dark:text-[#C4B5FD]">
              {isPractice
                ? "Practice Sequence (2 Steps)"
                : `Level ${sequence.length} (${gridCount === 16 ? "4×4 Expanded" : "3×3 Grid"})`}
            </span>
            <span className="text-[#5E597B] tabular-nums dark:text-[#B4AED6]">
              {phase === "playback"
                ? "Watch closely…"
                : phase === "practice-ok"
                  ? "Practice Ready!"
                  : `Step ${userStep}/${sequence.length}`}
            </span>
          </div>

          {activeEvent && surprisesOn && !isPractice && (
            <div className="animate-clay-reveal rounded-2xl border border-[#F59E0B]/30 bg-[#FFF8E6] px-3 py-2 text-xs font-extrabold text-[#B45309] dark:bg-[#3A2D16] dark:text-[#FDE047]">
              {activeEvent.notice}
            </div>
          )}

          <div className={`mx-auto grid max-w-[300px] gap-3 ${gridColsClass}`}>
            {Array.from({ length: gridCount }, (_, idx) => {
              const isLit = litCell === idx;
              const isGolden = activeEvent?.id === "golden-tile-seq" && surprisesOn;
              return (
                <button
                  key={idx}
                  type="button"
                  disabled={phase !== "player"}
                  onPointerDown={() => handleTileTap(idx)}
                  aria-label={`Grid square ${idx + 1}`}
                  className={`aspect-square cursor-pointer rounded-2xl transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#7C5CFC] disabled:cursor-default ${
                    isLit
                      ? isGolden
                        ? "scale-105 bg-gradient-to-br from-[#FDE047] to-[#F59E0B] shadow-lg"
                        : "scale-105 bg-gradient-to-br from-[#8B6DFF] to-[#5537DF] shadow-lg"
                      : "bg-[#EFEAFF] hover:bg-[#E2D9FF] dark:bg-[#28224A] dark:hover:bg-[#322B5C]"
                  }`}
                />
              );
            })}
          </div>

          {phase === "practice-ok" && (
            <div className="animate-tile-pop space-y-3 rounded-2xl bg-[#E4F8EC] p-4 dark:bg-[#1D3E2E]">
              <p className="inline-flex items-center gap-1.5 text-sm font-black text-[#15803D] dark:text-[#86EFAC]">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>Practice complete! Ready for progressive levels?</span>
              </p>
              <ClayButton onClick={startScored} className="w-full" withArrow>
                Start Scored Sequence Run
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
          onPlayAgain={startScored}
        />
      )}

      <GameScoreGuideCard config={config} />
    </div>
  );
}
