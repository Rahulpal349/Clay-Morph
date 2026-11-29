"use client";

import { useEffect, useState } from "react";
import { Play } from "lucide-react";
import { GAMES_CONFIG, type CelebrationStyle, type SurpriseEventConfig } from "@/config/games.config";
import { cryptoShuffle } from "@/lib/engines/random";
import {
  type ComputedScoreResult,
  evaluateChimpScore,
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

const TOTAL_SLOTS = 20;

interface BoardState {
  /** Map slotIdx (0..19) -> number value (1..count) or null */
  slots: Array<number | null>;
  count: number;
}

function dealChimpBoard(count: number): BoardState {
  const indices = cryptoShuffle(Array.from({ length: TOTAL_SLOTS }, (_, i) => i));
  const slots: Array<number | null> = Array(TOTAL_SLOTS).fill(null);
  for (let n = 1; n <= count; n++) {
    slots[indices[n - 1]] = n;
  }
  return { slots, count };
}

export default function ChimpTest() {
  const config = GAMES_CONFIG["chimp-test"];
  const { surprisesOn, setSurprisesOn, soundOn, setSoundOn } = useGamePreferences();

  const [phase, setPhase] = useState<"intro" | "playing" | "practice-ok" | "results">("intro");
  const [isPractice, setIsPractice] = useState(true);
  const [board, setBoard] = useState<BoardState>(() => ({ slots: Array(TOTAL_SLOTS).fill(null), count: 3 }));
  const [nextExpected, setNextExpected] = useState(1);
  const [masked, setMasked] = useState(false);
  const [strikes, setStrikes] = useState(0);
  const [maxCleared, setMaxCleared] = useState(0);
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

  const loadRound = (count: number, practiceMode: boolean) => {
    setIsPractice(practiceMode);
    setBoard(dealChimpBoard(count));
    setNextExpected(1);
    setMasked(false);
    setPhase("playing");
  };

  const startPractice = () => {
    setActiveEvent(null);
    loadRound(3, true);
  };

  const startScored = () => {
    setStrikes(0);
    setMaxCleared(0);
    setResultBundle(null);
    setActiveEvent(rollSurpriseEvent(config.id, surprisesOn));
    loadRound(4, false);
    playOptionalChime(587);
  };

  const finishGame = (finalMax: number, usedStrikes: number) => {
    const evalRes = evaluateChimpScore(finalMax, usedStrikes);
    const msg = drawNonRepeatingResultMessage(config.id, evalRes.tier);
    const celeb = pickNextCelebration();

    const badgeIds = [...checkContextualEasterEggs().badgeIds];
    if (finalMax >= 8) badgeIds.push("chimp-8");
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
  };

  const handleSlotTap = (slotIdx: number) => {
    if (phase !== "playing") return;
    const val = board.slots[slotIdx];
    if (val === null || val < nextExpected) return;

    if (val === nextExpected) {
      playOptionalChime(520 + val * 30, 0.08);
      if (val === 1) {
        setMasked(true);
      }

      if (val === board.count) {
        if (isPractice) {
          setPhase("practice-ok");
          return;
        }
        const cleared = board.count;
        setMaxCleared(cleared);
        if (cleared >= 14) {
          finishGame(cleared, strikes);
          return;
        }
        setActiveEvent(rollSurpriseEvent(config.id, surprisesOn));
        loadRound(cleared + 1, false);
      } else {
        setNextExpected(val + 1);
      }
      return;
    }

    // Wrong tile clicked
    playOptionalChime(230, 0.14);
    if (isPractice) {
      loadRound(3, true);
      return;
    }

    const nextStrikes = strikes + 1;
    setStrikes(nextStrikes);
    if (nextStrikes >= 3) {
      finishGame(maxCleared, nextStrikes);
    } else {
      loadRound(board.count, false);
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
          <h2 className="text-2xl font-black text-[#1E1B3A] dark:text-white">
            Chimp Spatial Working Memory Test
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
              Practice 3-Tile Board
            </ClayButton>
            <ClayButton onClick={startScored} withArrow>
              <span className="inline-flex items-center gap-1.5">
                <Play className="h-4 w-4" aria-hidden="true" />
                <span>Start Chimp Test</span>
              </span>
            </ClayButton>
          </div>
        </ClayCard>
      )}

      {(phase === "playing" || phase === "practice-ok") && (
        <ClayCard className="mx-auto max-w-xl space-y-4 text-center">
          <div className="flex items-center justify-between text-xs font-extrabold">
            <span className="rounded-full bg-[#ECE8FF] px-3 py-1 text-[#5537DF] dark:bg-[#2E2759] dark:text-[#C4B5FD]">
              {isPractice ? "Practice Grid (3 Tiles)" : `Numbers: ${board.count} • Next: #${nextExpected}`}
            </span>
            {!isPractice && (
              <span className="text-[#BE123C] dark:text-[#FDA4AF]">
                Strikes: {strikes} / 3
              </span>
            )}
          </div>

          {activeEvent && surprisesOn && !isPractice && (
            <div className="animate-clay-reveal rounded-2xl border border-[#F59E0B]/30 bg-[#FFF8E6] px-3 py-2 text-xs font-extrabold text-[#B45309] dark:bg-[#3A2D16] dark:text-[#FDE047]">
              {activeEvent.notice}
            </div>
          )}

          {phase === "playing" ? (
            <div className="grid grid-cols-5 gap-2 rounded-3xl bg-[#F4F1FF] p-3 dark:bg-[#191632]">
              {board.slots.map((val, idx) => {
                const visibleTile = val !== null && val >= nextExpected;
                if (!visibleTile) {
                  return <div key={idx} className="aspect-square rounded-2xl" />;
                }

                const showNumber = !masked || (activeEvent?.id === "chimp-extra-peek" && val === 2 && surprisesOn && nextExpected === 2);

                return (
                  <button
                    key={idx}
                    type="button"
                    onPointerDown={() => handleSlotTap(idx)}
                    aria-label={showNumber ? `Tile ${val}` : "Masked memory tile"}
                    className={`flex aspect-square cursor-pointer items-center justify-center rounded-2xl text-xl font-black shadow-sm transition-transform active:scale-90 ${
                      masked
                        ? "border-2 border-[#7C5CFC]/35 bg-white text-transparent dark:bg-[#2B2552]"
                        : "bg-gradient-to-br from-[#8B6DFF] to-[#6341EC] text-white"
                    }`}
                  >
                    {showNumber ? val : "?"}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="animate-tile-pop space-y-3 rounded-2xl bg-[#E4F8EC] p-5 dark:bg-[#1D3E2E]">
              <p className="text-sm font-black text-[#15803D] dark:text-[#86EFAC]">
                🎉 Practice mastered! Now snapshot 4 scattered numbers and climb as high as possible.
              </p>
              <ClayButton onClick={startScored} className="w-full" withArrow>
                Start Scored Chimp Run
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
