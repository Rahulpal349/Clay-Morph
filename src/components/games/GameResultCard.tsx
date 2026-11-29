"use client";

import React, { useEffect, useState } from "react";
import { Award, Calculator, Calendar, Info, ShieldCheck, Sparkles, Volume2, VolumeX } from "lucide-react";
import type { BadgeConfig, CelebrationStyle, GameConfig } from "@/config/games.config";
import type { ComputedScoreResult, RealScoreEntry } from "@/lib/engines/score-engine";
import {
  getSoundEnabled,
  getSurprisesEnabled,
  setSoundEnabled,
  setSurprisesEnabled,
} from "@/lib/engines/surprise-engine";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";
import { CopyButton } from "@/components/ui/CopyButton";

const CONFETTI_PIECES = [
  { left: "10%", delay: "0ms", color: "#7C5CFC", glyph: "●" },
  { left: "24%", delay: "90ms", color: "#EC4899", glyph: "◆" },
  { left: "38%", delay: "40ms", color: "#22C55E", glyph: "★" },
  { left: "54%", delay: "120ms", color: "#F59E0B", glyph: "●" },
  { left: "70%", delay: "60ms", color: "#0EA5E9", glyph: "◆" },
  { left: "86%", delay: "140ms", color: "#A855F7", glyph: "★" },
];

interface GamePreferencesBarProps {
  dailyChallenge: string;
  surprisesOn: boolean;
  onToggleSurprises: (next: boolean) => void;
  soundOn: boolean;
  onToggleSound: (next: boolean) => void;
  onSecretTrigger?: () => void;
  easterGreeting?: string | null;
}

export function GamePreferencesBar({
  dailyChallenge,
  surprisesOn,
  onToggleSurprises,
  soundOn,
  onToggleSound,
  onSecretTrigger,
  easterGreeting,
}: GamePreferencesBarProps) {
  const [tapCount, setTapCount] = useState(0);

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#7C5CFC]/15 bg-[#F8F6FF] px-4 py-2.5 dark:border-[#A78BFA]/20 dark:bg-[#1B1735]">
        <button
          type="button"
          onClick={() => {
            const next = tapCount + 1;
            setTapCount(next);
            if (next === 3 && onSecretTrigger) {
              onSecretTrigger();
            }
          }}
          title="Daily Challenge (Shared worldwide today)"
          className="flex min-w-0 cursor-pointer items-center gap-2 text-left text-xs font-bold text-[#1E1B3A] dark:text-white"
        >
          <Calendar className="h-3.5 w-3.5 shrink-0 text-[#5537DF] dark:text-[#C4B5FD]" aria-hidden="true" />
          <span className="truncate">
            <strong className="font-black text-[#5537DF] dark:text-[#C4B5FD]">Today:</strong> {dailyChallenge}
          </span>
        </button>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              const next = !surprisesOn;
              setSurprisesEnabled(next);
              onToggleSurprises(next);
            }}
            className={`min-h-8 cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-extrabold transition-colors ${
              surprisesOn
                ? "bg-[#ECE8FF] text-[#5537DF] dark:bg-[#2E2759] dark:text-[#C4B5FD]"
                : "bg-white text-[#5E597B] dark:bg-[#252046] dark:text-[#B4AED6]"
            }`}
          >
            ✨ Surprises: {surprisesOn ? "On" : "Off"}
          </button>
          <button
            type="button"
            onClick={() => {
              const next = !soundOn;
              setSoundEnabled(next);
              onToggleSound(next);
            }}
            aria-label={soundOn ? "Mute optional game chimes" : "Turn on optional game chimes"}
            className={`inline-flex min-h-8 cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-extrabold ${
              soundOn
                ? "bg-[#E4F8EC] text-[#15803D] dark:bg-[#1D3E2E] dark:text-[#86EFAC]"
                : "bg-white text-[#5E597B] dark:bg-[#252046] dark:text-[#B4AED6]"
            }`}
          >
            {soundOn ? <Volume2 className="h-3 w-3" /> : <VolumeX className="h-3 w-3" />}
            <span>{soundOn ? "Sound On" : "Sound Off"}</span>
          </button>
        </div>
      </div>

      {easterGreeting && (
        <div className="animate-clay-reveal rounded-2xl border border-[#F59E0B]/30 bg-[#FFF8E6] px-4 py-2 text-xs font-extrabold text-[#92400E] dark:bg-[#3A2D16] dark:text-[#FDE047]">
          {easterGreeting}
        </div>
      )}
    </div>
  );
}

/**
 * Hydration-safe hook mirroring SurpriseEngine user toggles.
 */
export function useGamePreferences() {
  const [surprisesOn, setSurprisesOn] = useState(true);
  const [soundOn, setSoundOn] = useState(false);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      setSurprisesOn(getSurprisesEnabled());
      setSoundOn(getSoundEnabled());
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

  return { surprisesOn, setSurprisesOn, soundOn, setSoundOn };
}

interface GameResultCardProps {
  config: GameConfig;
  computed: ComputedScoreResult;
  surpriseMessage: string;
  celebration: CelebrationStyle;
  surprisesOn: boolean;
  newlyUnlocked: BadgeConfig[];
  allBadges: BadgeConfig[];
  localScores: RealScoreEntry[];
  onPlayAgain: () => void;
  extraNote?: string;
}

export function GameResultCard({
  config,
  computed,
  surpriseMessage,
  celebration,
  surprisesOn,
  newlyUnlocked,
  allBadges,
  localScores,
  onPlayAgain,
  extraNote,
}: GameResultCardProps) {
  const [skipAnim, setSkipAnim] = useState(false);

  return (
    <div className="animate-clay-reveal relative overflow-hidden rounded-3xl border border-[#7C5CFC]/20 bg-white p-5 shadow-lg sm:p-6 dark:border-[#A78BFA]/20 dark:bg-[#211E3A]">
      {/* Rotating skippable CSS celebration layer */}
      {surprisesOn && !skipAnim && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-24 overflow-hidden">
          {CONFETTI_PIECES.map((p, idx) => (
            <span
              key={idx}
              style={{ left: p.left, animationDelay: p.delay, color: p.color }}
              className={`absolute top-1 text-lg ${
                celebration === "stars" || celebration === "fireworks"
                  ? "animate-surprise-star"
                  : "animate-surprise-confetti"
              }`}
            >
              {celebration === "fireworks" ? "✨" : celebration === "stars" ? "⭐" : p.glyph}
            </span>
          ))}
        </div>
      )}

      <div className="relative flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="text-3xl" aria-hidden="true">
            {computed.tier.companionEmoji}
          </span>
          <div>
            <p className="text-[11px] font-extrabold tracking-wider text-[#5537DF] uppercase dark:text-[#C4B5FD]">
              {computed.tier.label}
            </p>
            <h3 className="text-lg font-black text-[#1E1B3A] dark:text-white">
              {computed.tier.companionName}
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {surprisesOn && !skipAnim && (
            <button
              type="button"
              onClick={() => setSkipAnim(true)}
              className="cursor-pointer rounded-full bg-[#F4F1FF] px-2.5 py-1 text-[11px] font-bold text-[#5E597B] dark:bg-[#2A244D] dark:text-[#B4AED6]"
            >
              Skip Effect
            </button>
          )}
          <CopyButton
            text={`${config.name}: ${computed.displayValue} (${computed.tier.companionName})`}
            label="Copy Score"
          />
        </div>
      </div>

      {/* Primary real calculated display */}
      <div className="mt-4 rounded-2xl bg-gradient-to-br from-[#F4F0FF] to-[#E8E0FF] p-5 dark:from-[#2C2552] dark:to-[#221C42]">
        <p className="text-3xl font-black text-[#1E1B3A] tabular-nums sm:text-4xl dark:text-white">
          {computed.displayValue}
        </p>
        <p className="mt-1.5 text-sm font-bold text-[#5537DF] dark:text-[#C4B5FD]">
          {config.isFunPrediction
            ? "Fair Web Crypto roll • Bonus Lucky Points tracked for fun"
            : `Estimated percentile vs calibrated curve: better than ~${computed.percentileEstimate}%`}
        </p>
        {surprisesOn && surpriseMessage && (
          <p className="mt-3 rounded-xl bg-white/75 px-3.5 py-2.5 text-sm font-extrabold text-[#1E1B3A] dark:bg-[#1B1735]/80 dark:text-white">
            ✨ {surpriseMessage}
          </p>
        )}
        {extraNote && (
          <p className="mt-2 text-xs font-bold text-[#5E597B] dark:text-[#B4AED6]">
            {extraNote}
          </p>
        )}
      </div>

      {/* Genuine calculated breakdown grid */}
      <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {computed.breakdown.map((b) => (
          <div
            key={b.label}
            className="rounded-2xl bg-[#F8F6FF] p-3 text-center dark:bg-[#1B1735]"
          >
            <p className="text-[11px] font-extrabold text-[#615B80] dark:text-[#B4AED6]">
              {b.label}
            </p>
            <p className="mt-0.5 text-base font-black text-[#1E1B3A] tabular-nums dark:text-white">
              {b.value}
            </p>
          </div>
        ))}
      </div>

      {/* Unique tier fact */}
      <p className="mt-4 flex items-start gap-2 rounded-2xl bg-[#FAF9FF] p-3.5 text-xs leading-relaxed font-semibold text-[#5E597B] dark:bg-[#1B1735] dark:text-[#B8B2D8]">
        <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#5537DF] dark:text-[#C4B5FD]" aria-hidden="true" />
        <span>{computed.tier.funFact}</span>
      </p>

      {/* Newly unlocked badges */}
      {newlyUnlocked.length > 0 && (
        <div className="mt-4 space-y-2 rounded-2xl border border-[#F59E0B]/30 bg-[#FFF8E6] p-3.5 dark:bg-[#3A2D16]">
          <p className="flex items-center gap-1.5 text-xs font-black text-[#B45309] dark:text-[#FDE047]">
            <Award className="h-4 w-4" aria-hidden="true" />
            <span>New Achievement Unlocked!</span>
          </p>
          <div className="flex flex-wrap gap-2">
            {newlyUnlocked.map((b) => (
              <span
                key={b.id}
                className="animate-tile-pop inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-black text-[#1E1B3A] shadow-xs dark:bg-[#252046] dark:text-white"
              >
                <span>{b.emoji}</span>
                <span>{b.title}</span>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Earned badges summary */}
      {allBadges.length > 0 && (
        <div className="mt-4">
          <p className="mb-1.5 text-[11px] font-extrabold tracking-wider text-[#615B80] uppercase dark:text-[#B4AED6]">
            Your Unlocked Badges ({allBadges.length})
          </p>
          <div className="flex flex-wrap gap-1.5">
            {allBadges.map((b) => (
              <span
                key={b.id}
                title={b.description}
                className="inline-flex items-center gap-1 rounded-full bg-[#ECE8FF] px-2.5 py-1 text-[11px] font-extrabold text-[#5537DF] dark:bg-[#2E2759] dark:text-[#C4B5FD]"
              >
                <span>{b.emoji}</span>
                <span>{b.title}</span>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Real Personal Local Best History (zero fake players) */}
      {localScores.length > 0 && (
        <div className="mt-4 rounded-2xl bg-[#F8F6FF] p-3.5 dark:bg-[#1B1735]">
          <p className="mb-2 text-[11px] font-extrabold tracking-wider text-[#615B80] uppercase dark:text-[#B4AED6]">
            Your Real Personal Bests (This Browser Only)
          </p>
          <div className="flex flex-wrap gap-2">
            {localScores.map((entry, idx) => (
              <span
                key={`${entry.timestamp}-${idx}`}
                className="rounded-full bg-white px-3 py-1 text-xs font-black text-[#1E1B3A] shadow-xs tabular-nums dark:bg-[#252046] dark:text-white"
              >
                #{idx + 1}: {entry.label}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <ClayButton onClick={onPlayAgain} withArrow>
          Play Another Round
        </ClayButton>
        <p className="text-[11px] font-semibold text-[#5E597B] dark:text-[#B4AED6]">
          Formula: {computed.formulaExplanation}
        </p>
      </div>
    </div>
  );
}

/**
 * Dedicated honest "How we calculate your score" + Rules + Disclaimer + Privacy card
 * rendered on every Sample Game page.
 */
export function GameScoreGuideCard({ config }: { config: GameConfig }) {
  return (
    <ClayCard className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#ECE8FF] text-[#5537DF] dark:bg-[#2E2759] dark:text-[#C4B5FD]">
            <Calculator className="h-4 w-4" aria-hidden="true" />
          </span>
          <h3 className="text-base font-black text-[#1E1B3A] dark:text-white">
            How we calculate your score
          </h3>
        </div>
        {config.isHealthRelated && (
          <span className="rounded-full bg-[#FFE8F0] px-3 py-1 text-[11px] font-extrabold text-[#BE185D] dark:bg-[#462134] dark:text-[#F9A8D4]">
            For fun and awareness only, not a medical diagnosis.
          </span>
        )}
      </div>

      <div className="rounded-2xl bg-[#F8F6FF] p-3.5 font-mono text-xs font-bold text-[#1E1B3A] dark:bg-[#1B1735] dark:text-[#E2DDFF]">
        {config.howWeCalculateScore.formula}
      </div>

      <ul className="space-y-1.5 text-xs leading-relaxed font-semibold text-[#5E597B] dark:text-[#B8B2D8]">
        {config.howWeCalculateScore.details.map((d, i) => (
          <li key={i} className="flex items-start gap-2">
            <span className="mt-0.5 text-[#5537DF] dark:text-[#C4B5FD]">•</span>
            <span>{d}</span>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#7C5CFC]/10 pt-3 text-[11px] font-semibold text-[#5E597B] dark:border-[#A78BFA]/15 dark:text-[#B4AED6]">
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5 text-[#15803D] dark:text-[#86EFAC]" aria-hidden="true" />
          {config.privacyNote}
        </span>
        <span className="inline-flex items-center gap-1">
          <Info className="h-3.5 w-3.5" aria-hidden="true" />
          {config.disclaimer}
        </span>
      </div>
    </ClayCard>
  );
}

