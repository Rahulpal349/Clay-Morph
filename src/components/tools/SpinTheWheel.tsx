"use client";

import { useEffect, useRef, useState } from "react";
import { Plus, RotateCw, Trash2 } from "lucide-react";
import {
  GAMES_CONFIG,
  type CelebrationStyle,
  type SurpriseEventConfig,
} from "@/config/games.config";
import { cryptoRandomInt } from "@/lib/engines/random";
import {
  type ComputedScoreResult,
  evaluateWheelSession,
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
import { CopyButton } from "@/components/ui/CopyButton";

const SLICE_COLORS = [
  "#8B6DFF",
  "#38BDF8",
  "#4ADE80",
  "#FB923C",
  "#F472B6",
  "#FACC15",
  "#2DD4BF",
  "#A78BFA",
];

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function describeArcSlice(
  cx: number,
  cy: number,
  r: number,
  startAngle: number,
  endAngle: number
) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? "0" : "1";
  return `M ${cx} ${cy} L ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 0 ${end.x} ${end.y} Z`;
}

export default function SpinTheWheel() {
  const config = GAMES_CONFIG["spin-the-wheel"];
  const { surprisesOn, setSurprisesOn, soundOn, setSoundOn } = useGamePreferences();

  const [options, setOptions] = useState([
    "Masala Dosa",
    "Pizza",
    "Biryani",
    "Tacos",
    "Pasta",
    "Pav Bhaji",
  ]);
  const [newOption, setNewOption] = useState("");
  const [removeAfterWin, setRemoveAfterWin] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [isPracticeSpin, setIsPracticeSpin] = useState(false);
  const [winner, setWinner] = useState<string | null>(null);
  const [spinCount, setSpinCount] = useState(0);
  const [luckyPoints, setLuckyPoints] = useState(0);
  const [uniqueWins, setUniqueWins] = useState<string[]>([]);
  const [activeEvent, setActiveEvent] = useState<SurpriseEventConfig | null>(null);
  const [dailyChallenge, setDailyChallenge] = useState(config.dailyChallenges[0]);
  const [easterGreeting, setEasterGreeting] = useState<string | null>(null);

  const [sessionCard, setSessionCard] = useState<{
    computed: ComputedScoreResult;
    message: string;
    celebration: CelebrationStyle;
    newlyUnlocked: ReturnType<typeof unlockBadges>["newlyUnlocked"];
    allBadges: ReturnType<typeof unlockBadges>["allUnlocked"];
    localScores: ReturnType<typeof getRealLocalScores>;
  } | null>(null);

  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      setDailyChallenge(getDailyChallenge(config.id).challenge);
      const eggs = checkContextualEasterEggs();
      if (eggs.greeting) setEasterGreeting(eggs.greeting);
    });
    return () => {
      window.cancelAnimationFrame(raf);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, [config.id]);

  const addOption = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = newOption.trim();
    if (!clean || options.length >= 12) return;
    setOptions((prev) => [...prev, clean]);
    setNewOption("");
  };

  const performSpin = (practiceMode: boolean) => {
    if (spinning || options.length < 2) return;
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);

    setSpinning(true);
    setIsPracticeSpin(practiceMode);
    setWinner(null);
    setActiveEvent(null);

    // 100% fair uniform selection via Web Crypto rejection sampling
    const pickedIdx = cryptoRandomInt(0, options.length - 1);
    const chosenOption = options[pickedIdx];
    const sliceDeg = 360 / options.length;
    const centerOfSlice = pickedIdx * sliceDeg + sliceDeg / 2;
    const extraSpins = cryptoRandomInt(5, 7) * 360;
    const desiredMod = (360 - centerOfSlice + 360) % 360;
    const currentMod = ((rotation % 360) + 360) % 360;
    const delta = (desiredMod - currentMod + 360) % 360;

    setRotation((prev) => prev + extraSpins + delta);
    playOptionalChime(523, 0.1);

    const spinDurationMs = practiceMode ? 1300 : 3400;
    timerRef.current = window.setTimeout(() => {
      setSpinning(false);
      setWinner(chosenOption);
      timerRef.current = null;
      playOptionalChime(784, 0.22);

      if (practiceMode) return;

      const ev = rollSurpriseEvent(config.id, surprisesOn);
      setActiveEvent(ev);

      const bonusPts = ev?.id === "mystery-double-confetti" ? 25 : ev?.rarity === "rare" ? 40 : 0;
      const nextSpins = spinCount + 1;
      const nextPts = luckyPoints + 10 + bonusPts;
      const nextUnique = uniqueWins.includes(chosenOption)
        ? uniqueWins
        : [...uniqueWins, chosenOption];

      setSpinCount(nextSpins);
      setLuckyPoints(nextPts);
      setUniqueWins(nextUnique);

      if (removeAfterWin && options.length > 2) {
        setOptions((prev) => prev.filter((_, i) => i !== pickedIdx));
      }

      const evalRes = evaluateWheelSession(
        nextSpins,
        nextUnique.length,
        nextPts,
        options.length
      );
      const msg = drawNonRepeatingResultMessage(config.id, evalRes.tier);
      const celeb = pickNextCelebration();

      const badgeIds: string[] = [...checkContextualEasterEggs().badgeIds];
      if (nextSpins >= 3) badgeIds.push("wheel-streak-3");
      if (ev?.rarity === "rare") badgeIds.push("rare-visitor");

      const badgeRes = unlockBadges(config.id, badgeIds);
      const saved = saveRealLocalScore(
        config.id,
        { score: nextPts, label: `${chosenOption} (${nextPts} pts)`, timestamp: Date.now() },
        true
      );

      setSessionCard({
        computed: evalRes,
        message: msg,
        celebration: celeb,
        newlyUnlocked: badgeRes.newlyUnlocked,
        allBadges: badgeRes.allUnlocked,
        localScores: saved,
      });
    }, spinDurationMs);
  };

  const sliceAngle = 360 / Math.max(1, options.length);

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

      <div className="grid gap-6 md:grid-cols-12">
        <ClayCard className="md:col-span-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
              Wheel Options ({options.length})
            </h2>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setOptions(["Masala Chai", "Cold Coffee", "Lassi", "Momos", "Samosa", "Pani Puri"]);
                  setWinner(null);
                }}
                className="cursor-pointer rounded-full bg-[#FFF3DC] px-2.5 py-1 text-[11px] font-extrabold text-[#B45309] dark:bg-[#443118] dark:text-[#FDE047]"
              >
                🇮🇳 Snacks
              </button>
              <button
                type="button"
                onClick={() => {
                  setOptions(["Yes", "No", "Maybe", "Do Both"]);
                  setWinner(null);
                }}
                className="cursor-pointer rounded-full bg-[#F4F1FF] px-2.5 py-1 text-[11px] font-extrabold text-[#5537DF] dark:bg-[#2A244D] dark:text-[#C4B5FD]"
              >
                Yes/No
              </button>
            </div>
          </div>

          <form onSubmit={addOption} className="flex gap-2">
            <input
              type="text"
              value={newOption}
              onChange={(e) => setNewOption(e.target.value)}
              placeholder="Add an option…"
              aria-label="Add wheel option"
              className="clay-input min-h-11 flex-1 px-3.5 text-base font-bold text-[#1E1B3A] dark:text-white"
            />
            <button
              type="submit"
              aria-label="Add option"
              className="clay-cta flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center"
            >
              <Plus className="h-4 w-4" />
            </button>
          </form>

          <div className="max-h-48 space-y-1.5 overflow-y-auto pr-1">
            {options.map((opt, idx) => (
              <div
                key={`${opt}-${idx}`}
                className="flex items-center justify-between gap-2 rounded-2xl bg-[#F8F6FF] px-3.5 py-2 dark:bg-[#1B1735]"
              >
                <span className="flex items-center gap-2 text-sm font-bold text-[#1E1B3A] dark:text-white">
                  <span
                    aria-hidden="true"
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: SLICE_COLORS[idx % SLICE_COLORS.length] }}
                  />
                  {opt}
                </span>
                {options.length > 2 && (
                  <button
                    type="button"
                    onClick={() => setOptions((prev) => prev.filter((_, i) => i !== idx))}
                    aria-label={`Remove ${opt}`}
                    className="cursor-pointer text-[#7A7596] hover:text-[#BE123C] dark:text-[#A9A2CC]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            ))}
          </div>

          <label className="flex cursor-pointer items-center gap-2 text-xs font-bold text-[#5E597B] dark:text-[#B4AED6]">
            <input
              type="checkbox"
              checked={removeAfterWin}
              onChange={(e) => setRemoveAfterWin(e.target.checked)}
              className="h-4 w-4 accent-[#6D4AF6]"
            />
            <span>Remove winner after spin (Raffle Mode)</span>
          </label>

          <div className="grid gap-2 sm:grid-cols-2">
            <ClayButton
              variant="secondary"
              onClick={() => performSpin(true)}
              disabled={spinning || options.length < 2}
            >
              Practice Spin
            </ClayButton>
            <ClayButton
              onClick={() => performSpin(false)}
              disabled={spinning || options.length < 2}
              withArrow
            >
              <span className="inline-flex items-center gap-1.5">
                <RotateCw className={`h-4 w-4 ${spinning ? "animate-spin" : ""}`} aria-hidden="true" />
                <span>{spinning ? "Spinning…" : "Spin Fairly"}</span>
              </span>
            </ClayButton>
          </div>
        </ClayCard>

        <ClayCard className="md:col-span-7 flex flex-col items-center justify-center py-6 text-center">
          <div
            aria-hidden="true"
            className="z-10 -mb-3 h-0 w-0 border-x-[12px] border-t-[20px] border-x-transparent border-t-[#1E1B3A] drop-shadow-md dark:border-t-white"
          />

          <div className="relative w-full max-w-[290px] sm:max-w-[320px]">
            <svg
              viewBox="0 0 300 300"
              className="w-full drop-shadow-[0_18px_32px_rgba(74,58,160,0.28)]"
              style={{
                transform: `rotate(${rotation}deg)`,
                transition: spinning
                  ? `transform ${isPracticeSpin ? "1.3s" : "3.4s"} cubic-bezier(0.12, 0.85, 0.18, 1)`
                  : "none",
              }}
            >
              {options.map((label, idx) => {
                const start = idx * sliceAngle;
                const end = start + sliceAngle;
                const mid = start + sliceAngle / 2;
                const textPos = polarToCartesian(150, 150, 96, mid);

                return (
                  <g key={idx}>
                    <path
                      d={describeArcSlice(150, 150, 144, start, end)}
                      fill={SLICE_COLORS[idx % SLICE_COLORS.length]}
                      stroke="#FFFFFF"
                      strokeWidth="2.5"
                    />
                    <text
                      x={textPos.x}
                      y={textPos.y}
                      fill="#1E1B3A"
                      fontSize="12"
                      fontWeight="800"
                      textAnchor="middle"
                      dominantBaseline="middle"
                      transform={`rotate(${mid}, ${textPos.x}, ${textPos.y})`}
                    >
                      {label.length > 10 ? `${label.slice(0, 9)}…` : label}
                    </text>
                  </g>
                );
              })}
              <circle cx="150" cy="150" r="22" fill="#FFFFFF" stroke="#6D4AF6" strokeWidth="4" />
            </svg>
          </div>

          <div className="mt-5 min-h-14 space-y-2">
            {activeEvent && surprisesOn && (
              <p className="animate-clay-reveal rounded-full bg-[#FFF8E6] px-3.5 py-1 text-xs font-extrabold text-[#B45309] dark:bg-[#3A2D16] dark:text-[#FDE047]">
                {activeEvent.notice}
              </p>
            )}
            {winner ? (
              <div className="animate-tile-pop flex flex-wrap items-center justify-center gap-3">
                <span className="rounded-full bg-[#E4F8EC] px-4 py-2 text-base font-black text-[#15803D] dark:bg-[#1D3E2E] dark:text-[#86EFAC]">
                  {isPracticeSpin ? `Practice Winner: ${winner}` : `🎉 Winner: ${winner}`}
                </span>
                <CopyButton text={winner} label="Copy" />
              </div>
            ) : (
              <p className="text-sm font-bold text-[#5E597B] dark:text-[#B4AED6]">
                {spinning
                  ? isPracticeSpin
                    ? "Running quick practice test…"
                    : "Web Crypto fair spin in motion…"
                  : `Equal ${(100 / Math.max(1, options.length)).toFixed(1)}% probability per slice.`}
              </p>
            )}
          </div>
        </ClayCard>
      </div>

      {sessionCard && (
        <GameResultCard
          config={config}
          computed={sessionCard.computed}
          surpriseMessage={sessionCard.message}
          celebration={sessionCard.celebration}
          surprisesOn={surprisesOn}
          newlyUnlocked={sessionCard.newlyUnlocked}
          allBadges={sessionCard.allBadges}
          localScores={sessionCard.localScores}
          onPlayAgain={() => performSpin(false)}
          extraNote="Latest fair pick landed above; Lucky Points track fun session bonuses without affecting odds."
        />
      )}

      <GameScoreGuideCard config={config} />
    </div>
  );
}
