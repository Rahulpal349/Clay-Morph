"use client";

import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import { GAMES_CONFIG, type CelebrationStyle, type SurpriseEventConfig } from "@/config/games.config";
import { type MathQuestion, generateMathQuestion } from "@/lib/fun/games";
import {
  type ComputedScoreResult,
  evaluateMentalMathScore,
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

const TOTAL_ROUNDS = 10;

export default function MentalMathTest() {
  const config = GAMES_CONFIG["mental-math-test"];
  const { surprisesOn, setSurprisesOn, soundOn, setSoundOn } = useGamePreferences();

  const [phase, setPhase] = useState<"intro" | "practice" | "testing" | "practice-ok" | "results">("intro");
  const [question, setQuestion] = useState<MathQuestion>({ prompt: "8 + 7", answer: 15 });
  const [input, setInput] = useState("");
  const [roundIdx, setRoundIdx] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [streak, setStreak] = useState(0);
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

  const qStartRef = useRef<number>(0);
  const qDeltasRef = useRef<number[]>([]);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      setDailyChallenge(getDailyChallenge(config.id).challenge);
      const eggs = checkContextualEasterEggs();
      if (eggs.greeting) setEasterGreeting(eggs.greeting);
    });
    return () => window.cancelAnimationFrame(raf);
  }, [config.id]);

  const startPractice = () => {
    setQuestion(generateMathQuestion("easy", 0));
    setInput("");
    setActiveEvent(null);
    setPhase("practice");
  };

  const startScored = () => {
    setRoundIdx(0);
    setCorrectCount(0);
    setStreak(0);
    setBonusPts(0);
    setInput("");
    qDeltasRef.current = [];
    setResultBundle(null);
    setActiveEvent(rollSurpriseEvent(config.id, surprisesOn));
    setQuestion(generateMathQuestion("easy", 0));
    qStartRef.current = performance.now();
    setPhase("testing");
    playOptionalChime(587);
  };

  const submitAnswer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    const elapsed = Math.max(1, Math.round(performance.now() - qStartRef.current));
    const ok = Number(input) === question.answer;

    if (phase === "practice") {
      if (ok) {
        setPhase("practice-ok");
      } else {
        setInput("");
        setQuestion(generateMathQuestion("easy", 0, question.prompt));
      }
      return;
    }

    if (phase !== "testing") return;

    qDeltasRef.current.push(elapsed);
    const nextCorrect = correctCount + (ok ? 1 : 0);
    const nextStreak = ok ? streak + 1 : 0;
    const roundBonus = ok && activeEvent?.id === "double-math-bonus" ? 8 : 0;
    const nextBonus = bonusPts + roundBonus;

    setCorrectCount(nextCorrect);
    setStreak(nextStreak);
    setBonusPts(nextBonus);
    playOptionalChime(ok ? 680 : 280, 0.08);

    if (roundIdx + 1 >= TOTAL_ROUNDS) {
      const avgMs = Math.round(
        qDeltasRef.current.reduce((s, d) => s + d, 0) / Math.max(1, qDeltasRef.current.length)
      );
      const evalRes = evaluateMentalMathScore(nextCorrect, TOTAL_ROUNDS, avgMs, nextBonus);
      const msg = drawNonRepeatingResultMessage(config.id, evalRes.tier);
      const celeb = pickNextCelebration();

      const badgeIds = [...checkContextualEasterEggs().badgeIds];
      if (nextCorrect === TOTAL_ROUNDS) badgeIds.push("math-10-10");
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
      const nextTier: "easy" | "medium" | "hard" =
        nextStreak >= 5 ? "hard" : nextStreak >= 2 || roundIdx >= 3 ? "medium" : "easy";
      setRoundIdx((r) => r + 1);
      setInput("");
      setActiveEvent(rollSurpriseEvent(config.id, surprisesOn));
      setQuestion(generateMathQuestion(nextTier, nextStreak, question.prompt));
      qStartRef.current = performance.now();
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
            Adaptive Mental Math Assessment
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
              Practice 1 Warm-Up
            </ClayButton>
            <ClayButton onClick={startScored} withArrow>
              <span className="inline-flex items-center gap-1.5">
                <Play className="h-4 w-4" aria-hidden="true" />
                <span>Start 10 Adaptive Questions</span>
              </span>
            </ClayButton>
          </div>
        </ClayCard>
      )}

      {(phase === "practice" || phase === "testing" || phase === "practice-ok") && (
        <ClayCard className="mx-auto max-w-xl space-y-5 text-center">
          <div className="flex items-center justify-between text-xs font-extrabold">
            <span className="rounded-full bg-[#ECE8FF] px-3 py-1 text-[#5537DF] dark:bg-[#2E2759] dark:text-[#C4B5FD]">
              {phase === "practice"
                ? "Practice Warm-Up"
                : phase === "practice-ok"
                  ? "Practice Ready"
                  : `Question ${roundIdx + 1} / ${TOTAL_ROUNDS}`}
            </span>
            {phase === "testing" && (
              <span className="text-[#5E597B] tabular-nums dark:text-[#B4AED6]">
                Correct: {correctCount} • 🔥 {streak}
              </span>
            )}
          </div>

          {activeEvent && surprisesOn && phase === "testing" && (
            <div className="animate-clay-reveal rounded-2xl border border-[#F59E0B]/30 bg-[#FFF8E6] px-3 py-2 text-xs font-extrabold text-[#B45309] dark:bg-[#3A2D16] dark:text-[#FDE047]">
              {activeEvent.notice}
            </div>
          )}

          {phase === "practice-ok" ? (
            <div className="animate-tile-pop space-y-3 rounded-2xl bg-[#E4F8EC] p-5 dark:bg-[#1D3E2E]">
              <p className="text-sm font-black text-[#15803D] dark:text-[#86EFAC]">
                ✅ Warm-up nailed! Questions adapt dynamically upward as your streak grows.
              </p>
              <ClayButton onClick={startScored} className="w-full" withArrow>
                Start Scored 10-Round Sprint
              </ClayButton>
            </div>
          ) : (
            <form onSubmit={submitAnswer} className="space-y-4">
              <div className="rounded-3xl bg-[#F4F1FF] py-8 text-4xl font-black text-[#1E1B3A] tabular-nums dark:bg-[#1B1735] dark:text-white">
                {question.tag && (
                  <span className="mb-2 inline-block rounded-full bg-[#FFE8F0] px-3 py-0.5 text-[11px] font-extrabold text-[#BE123C] dark:bg-[#462134] dark:text-[#FDA4AF]">
                    {question.tag}
                  </span>
                )}
                <div>
                  {question.prompt.includes("=")
                    ? question.prompt
                    : `${question.prompt} = ?`}
                </div>
              </div>

              <div className="flex gap-2.5">
                <input
                  type="text"
                  inputMode="numeric"
                  autoFocus
                  value={input}
                  onChange={(e) => setInput(e.target.value.replace(/[^\d-]/g, ""))}
                  placeholder="Answer"
                  aria-label="Enter numeric answer"
                  className="clay-input min-h-12 flex-1 px-4 text-center text-xl font-black text-[#1E1B3A] dark:text-white"
                />
                <ClayButton type="submit" withArrow>
                  Submit
                </ClayButton>
              </div>
            </form>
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
