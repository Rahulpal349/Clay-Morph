"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Play } from "lucide-react";
import { GAMES_CONFIG, type CelebrationStyle, type SurpriseEventConfig } from "@/config/games.config";
import { cryptoRandomInt, cryptoShuffle } from "@/lib/engines/random";
import {
  type ComputedScoreResult,
  evaluateStroopScore,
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

interface StroopColor {
  id: string;
  label: string;
  hex: string;
  btnBg: string;
}

const STROOP_COLORS: StroopColor[] = [
  { id: "red", label: "RED", hex: "#E11D48", btnBg: "bg-[#E11D48] text-white" },
  { id: "blue", label: "BLUE", hex: "#2563EB", btnBg: "bg-[#2563EB] text-white" },
  { id: "green", label: "GREEN", hex: "#16A34A", btnBg: "bg-[#16A34A] text-white" },
  { id: "amber", label: "AMBER", hex: "#D97706", btnBg: "bg-[#D97706] text-white" },
];

interface StroopPrompt {
  word: string;
  inkId: string;
  inkHex: string;
  congruent: boolean;
}

function buildStroopDeck(total: number): StroopPrompt[] {
  const out: StroopPrompt[] = [];
  for (let i = 0; i < total; i++) {
    const wordIdx = cryptoRandomInt(0, STROOP_COLORS.length - 1);
    // ~33% congruent, ~67% incongruent interference trials
    const congruent = i % 3 === 0;
    const inkIdx = congruent
      ? wordIdx
      : (wordIdx + 1 + cryptoRandomInt(0, STROOP_COLORS.length - 2)) % STROOP_COLORS.length;
    out.push({
      word: STROOP_COLORS[wordIdx].label,
      inkId: STROOP_COLORS[inkIdx].id,
      inkHex: STROOP_COLORS[inkIdx].hex,
      congruent,
    });
  }
  return cryptoShuffle(out);
}

export default function StroopTest() {
  const config = GAMES_CONFIG["stroop-test"];
  const { surprisesOn, setSurprisesOn, soundOn, setSoundOn } = useGamePreferences();

  const [phase, setPhase] = useState<"intro" | "practice" | "testing" | "practice-ok" | "results">("intro");
  const [deck, setDeck] = useState<StroopPrompt[]>([]);
  const [trialIdx, setTrialIdx] = useState(0);
  const [buttonOrder, setButtonOrder] = useState<StroopColor[]>(STROOP_COLORS);
  const [trials, setTrials] = useState<Array<{ congruent: boolean; correct: boolean; reactionMs: number }>>([]);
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

  const onsetRef = useRef<number>(0);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      setDailyChallenge(getDailyChallenge(config.id).challenge);
      const eggs = checkContextualEasterEggs();
      if (eggs.greeting) setEasterGreeting(eggs.greeting);
    });
    return () => window.cancelAnimationFrame(raf);
  }, [config.id]);

  const currentPrompt = useMemo(
    () =>
      deck[trialIdx] ?? {
        word: "BLUE",
        inkId: "red",
        inkHex: "#E11D48",
        congruent: false,
      },
    [deck, trialIdx]
  );

  const startPractice = () => {
    setDeck(buildStroopDeck(2));
    setTrialIdx(0);
    setButtonOrder(STROOP_COLORS);
    setActiveEvent(null);
    setPhase("practice");
    onsetRef.current = performance.now();
  };

  const startScored = () => {
    setDeck(buildStroopDeck(12));
    setTrialIdx(0);
    setTrials([]);
    setButtonOrder(STROOP_COLORS);
    setResultBundle(null);
    setActiveEvent(rollSurpriseEvent(config.id, surprisesOn));
    setPhase("testing");
    onsetRef.current = performance.now();
    playOptionalChime(587);
  };

  const handlePickColor = useCallback(
    (colorId: string) => {
      if (phase !== "practice" && phase !== "testing") return;
      const reactionMs = Math.max(1, Math.round(performance.now() - onsetRef.current));
      const ok = colorId === currentPrompt.inkId;
      playOptionalChime(ok ? 660 : 280, 0.08);

      if (phase === "practice") {
        if (trialIdx + 1 >= deck.length) {
          setPhase("practice-ok");
        } else {
          setTrialIdx((i) => i + 1);
          onsetRef.current = performance.now();
        }
        return;
      }

      const nextTrials = [
        ...trials,
        { congruent: currentPrompt.congruent, correct: ok, reactionMs },
      ];
      setTrials(nextTrials);

      if (trialIdx + 1 >= deck.length) {
        const evalRes = evaluateStroopScore(nextTrials);
        const msg = drawNonRepeatingResultMessage(config.id, evalRes.tier);
        const celeb = pickNextCelebration();

        const badgeIds = [...checkContextualEasterEggs().badgeIds];
        if (evalRes.primaryScore === 100) badgeIds.push("stroop-100");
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
        playOptionalChime(784, 0.2);
      } else {
        const nextEv = rollSurpriseEvent(config.id, surprisesOn);
        setActiveEvent(nextEv);
        if (nextEv?.id === "stroop-twist-speed") {
          setButtonOrder(cryptoShuffle(STROOP_COLORS));
        } else {
          setButtonOrder(STROOP_COLORS);
        }
        setTrialIdx((i) => i + 1);
        onsetRef.current = performance.now();
      }
    },
    [phase, currentPrompt, trialIdx, deck.length, trials, config.id, activeEvent, surprisesOn]
  );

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
            Stroop Color–Word Interference Test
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
              Practice 2 Quick Taps
            </ClayButton>
            <ClayButton onClick={startScored} withArrow>
              <span className="inline-flex items-center gap-1.5">
                <Play className="h-4 w-4" aria-hidden="true" />
                <span>Start 12-Trial Stroop Test</span>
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
                ? `Practice ${trialIdx + 1}/${deck.length}`
                : phase === "practice-ok"
                  ? "Practice Done"
                  : `Trial ${trialIdx + 1} of ${deck.length}`}
            </span>
            <span className="text-[#5E597B] dark:text-[#B4AED6]">
              Tap the INK COLOR (not the word!)
            </span>
          </div>

          {activeEvent && surprisesOn && phase === "testing" && (
            <div className="animate-clay-reveal rounded-2xl border border-[#F59E0B]/30 bg-[#FFF8E6] px-3 py-2 text-xs font-extrabold text-[#B45309] dark:bg-[#3A2D16] dark:text-[#FDE047]">
              {activeEvent.notice}
            </div>
          )}

          {phase === "practice-ok" ? (
            <div className="animate-tile-pop space-y-3 rounded-2xl bg-[#E4F8EC] p-5 dark:bg-[#1D3E2E]">
              <p className="text-sm font-black text-[#15803D] dark:text-[#86EFAC]">
                🎯 Practice complete! Let&apos;s measure your real Congruent vs Incongruent interference speed.
              </p>
              <ClayButton onClick={startScored} className="w-full" withArrow>
                Start 12 Scored Trials
              </ClayButton>
            </div>
          ) : (
            <>
              <div className="flex min-h-40 items-center justify-center rounded-3xl bg-white p-6 shadow-inner dark:bg-[#191632]">
                <span
                  key={trialIdx}
                  style={{ color: currentPrompt.inkHex }}
                  className="animate-tile-pop text-5xl font-black tracking-wider sm:text-6xl"
                >
                  {currentPrompt.word}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {buttonOrder.map((btn) => (
                  <button
                    key={btn.id}
                    type="button"
                    onPointerDown={() => handlePickColor(btn.id)}
                    className={`min-h-14 cursor-pointer rounded-2xl px-3 py-3 text-sm font-black shadow-md transition-transform active:scale-95 ${btn.btnBg}`}
                  >
                    {btn.label}
                  </button>
                ))}
              </div>
            </>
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
