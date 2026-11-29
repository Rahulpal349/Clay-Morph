"use client";

import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import { GAMES_CONFIG, type CelebrationStyle, type SurpriseEventConfig } from "@/config/games.config";
import { cryptoRandomInt } from "@/lib/engines/random";
import {
  type ComputedScoreResult,
  evaluateNumberMemoryScore,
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

function generateRandomDigits(length: number): string {
  const first = String(cryptoRandomInt(1, 9));
  let rest = "";
  for (let i = 1; i < length; i++) {
    rest += String(cryptoRandomInt(0, 9));
  }
  return first + rest;
}

export default function NumberMemoryTest() {
  const config = GAMES_CONFIG["number-memory-test"];
  const { surprisesOn, setSurprisesOn, soundOn, setSoundOn } = useGamePreferences();

  const [phase, setPhase] = useState<"intro" | "show" | "input" | "practice-ok" | "results">("intro");
  const [isPractice, setIsPractice] = useState(true);
  const [digits, setDigits] = useState("42");
  const [typed, setTyped] = useState("");
  const [maxClearedDigits, setMaxClearedDigits] = useState(0);
  const [progressPct, setProgressPct] = useState(100);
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

  const rafTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      setDailyChallenge(getDailyChallenge(config.id).challenge);
      const eggs = checkContextualEasterEggs();
      if (eggs.greeting) setEasterGreeting(eggs.greeting);
    });
    return () => {
      window.cancelAnimationFrame(raf);
      if (rafTimerRef.current !== null) window.cancelAnimationFrame(rafTimerRef.current);
    };
  }, [config.id]);

  const showNumberFor = (val: string, extraMs = 0) => {
    if (rafTimerRef.current !== null) window.cancelAnimationFrame(rafTimerRef.current);
    setDigits(val);
    setTyped("");
    setProgressPct(100);
    setPhase("show");

    const durationMs = 950 + val.length * 360 + extraMs;
    const start = performance.now();
    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.max(0, 100 - (elapsed / durationMs) * 100);
      setProgressPct(pct);
      if (elapsed < durationMs) {
        rafTimerRef.current = window.requestAnimationFrame(tick);
      } else {
        setPhase("input");
        rafTimerRef.current = null;
      }
    };
    rafTimerRef.current = window.requestAnimationFrame(tick);
  };

  const startPractice = () => {
    setIsPractice(true);
    setActiveEvent(null);
    showNumberFor(generateRandomDigits(2));
  };

  const startScored = () => {
    setIsPractice(false);
    setMaxClearedDigits(0);
    setResultBundle(null);
    const ev = rollSurpriseEvent(config.id, surprisesOn);
    setActiveEvent(ev);
    showNumberFor(generateRandomDigits(3), ev?.id === "golden-digit-boost" ? 400 : 0);
    playOptionalChime(587);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phase !== "input" || !typed.trim()) return;

    const cleanTyped = typed.trim();
    const exactMatch = cleanTyped === digits;

    if (isPractice) {
      if (exactMatch) {
        setPhase("practice-ok");
      } else {
        showNumberFor(generateRandomDigits(2));
      }
      return;
    }

    if (exactMatch) {
      const clearedLen = digits.length;
      setMaxClearedDigits(clearedLen);
      playOptionalChime(700, 0.1);
      const nextEv = rollSurpriseEvent(config.id, surprisesOn);
      setActiveEvent(nextEv);
      showNumberFor(
        generateRandomDigits(clearedLen + 1),
        nextEv?.id === "golden-digit-boost" ? 400 : 0
      );
    } else {
      const finalSpan = Math.max(0, maxClearedDigits);
      const evalRes = evaluateNumberMemoryScore(finalSpan);
      const msg = drawNonRepeatingResultMessage(config.id, evalRes.tier);
      const celeb = pickNextCelebration();

      const badgeIds = [...checkContextualEasterEggs().badgeIds];
      if (finalSpan >= 8) badgeIds.push("digit-span-8");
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
      playOptionalChime(310, 0.18);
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
            Crypto-Random Digit Span Test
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
              Practice 2-Digit Warm-Up
            </ClayButton>
            <ClayButton onClick={startScored} withArrow>
              <span className="inline-flex items-center gap-1.5">
                <Play className="h-4 w-4" aria-hidden="true" />
                <span>Start Number Test</span>
              </span>
            </ClayButton>
          </div>
        </ClayCard>
      )}

      {(phase === "show" || phase === "input" || phase === "practice-ok") && (
        <ClayCard className="mx-auto max-w-xl space-y-5 text-center">
          <div className="flex items-center justify-between text-xs font-extrabold">
            <span className="rounded-full bg-[#ECE8FF] px-3 py-1 text-[#5537DF] dark:bg-[#2E2759] dark:text-[#C4B5FD]">
              {isPractice ? "Practice (2 Digits)" : `Level ${digits.length - 2} • ${digits.length} Digits`}
            </span>
            {!isPractice && (
              <span className="text-[#5E597B] dark:text-[#B4AED6]">
                Best Recalled So Far: {maxClearedDigits} digits
              </span>
            )}
          </div>

          {activeEvent && surprisesOn && !isPractice && (
            <div className="animate-clay-reveal rounded-2xl border border-[#F59E0B]/30 bg-[#FFF8E6] px-3 py-2 text-xs font-extrabold text-[#B45309] dark:bg-[#3A2D16] dark:text-[#FDE047]">
              {activeEvent.notice}
            </div>
          )}

          {phase === "show" && (
            <div className="space-y-4 rounded-3xl bg-[#F4F1FF] p-8 dark:bg-[#1B1735]">
              <p className="text-4xl font-black tracking-[0.2em] text-[#1E1B3A] tabular-nums sm:text-5xl dark:text-white">
                {digits}
              </p>
              <div className="h-2.5 overflow-hidden rounded-full bg-[#DED6FA] dark:bg-[#2D2654]">
                <div
                  className="h-full bg-gradient-to-r from-[#8B6DFF] to-[#22C55E]"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <p className="text-xs font-bold text-[#5E597B] dark:text-[#B4AED6]">
                Memorize cleanly before the timer fades!
              </p>
            </div>
          )}

          {phase === "input" && (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-sm font-extrabold text-[#1E1B3A] dark:text-white">
                Type the exact {digits.length}-digit number you saw:
              </p>
              <input
                type="text"
                inputMode="numeric"
                autoFocus
                value={typed}
                onChange={(e) => setTyped(e.target.value.replace(/\D/g, ""))}
                placeholder="Enter digits…"
                aria-label="Enter memorized digits"
                className="clay-input min-h-13 w-full px-4 text-center text-2xl font-black tracking-[0.22em] text-[#1E1B3A] tabular-nums dark:text-white"
              />
              <ClayButton type="submit" className="w-full" withArrow>
                Verify Number
              </ClayButton>
            </form>
          )}

          {phase === "practice-ok" && (
            <div className="animate-tile-pop space-y-3 rounded-2xl bg-[#E4F8EC] p-4 dark:bg-[#1D3E2E]">
              <p className="text-sm font-black text-[#15803D] dark:text-[#86EFAC]">
                🎉 Practice nailed! Starting scored 3-digit escalation next.
              </p>
              <ClayButton onClick={startScored} className="w-full" withArrow>
                Start Scored Digit Run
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
          extraNote={`Missed string was ${digits}; you typed ${typed || "—"}.`}
        />
      )}

      <GameScoreGuideCard config={config} />
    </div>
  );
}
