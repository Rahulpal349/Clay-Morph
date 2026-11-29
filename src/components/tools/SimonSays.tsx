"use client";

import { useEffect, useRef, useState } from "react";
import { useLocalState } from "@/lib/useLocalState";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";

const PADS = [
  { id: 0, label: "Mint", freq: 523.25, idle: "bg-[#86EFAC]/75 dark:bg-[#194A34]", lit: "bg-[#22C55E] scale-105 shadow-[0_0_28px_rgba(34,197,94,0.65)]" },
  { id: 1, label: "Rose", freq: 659.25, idle: "bg-[#FDA4AF]/75 dark:bg-[#521D30]", lit: "bg-[#F43F5E] scale-105 shadow-[0_0_28px_rgba(244,63,94,0.65)]" },
  { id: 2, label: "Gold", freq: 783.99, idle: "bg-[#FDE047]/80 dark:bg-[#4D3B16]", lit: "bg-[#F59E0B] scale-105 shadow-[0_0_28px_rgba(245,158,11,0.65)]" },
  { id: 3, label: "Indigo", freq: 987.77, idle: "bg-[#C4B5FD]/80 dark:bg-[#312566]", lit: "bg-[#7C5CFC] scale-105 shadow-[0_0_28px_rgba(124,92,252,0.65)]" },
];

function pickRandomPad(): number {
  return Math.floor(Math.random() * 4);
}

function playTone(freq: number) {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.14, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.24);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.25);
  } catch {
    // Audio optional
  }
}

export default function SimonSays() {
  const [sequence, setSequence] = useState<number[]>([]);
  const [userStep, setUserStep] = useState(0);
  const [litPad, setLitPad] = useState<number | null>(null);
  const [phase, setPhase] = useState<"idle" | "playback" | "player" | "gameover">("idle");
  const [muted, setMuted] = useState(false);
  const [bestLevel, setBestLevel] = useLocalState("claytools:simon_best", 0);
  const timersRef = useRef<number[]>([]);

  const clearAll = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => clearAll, []);

  const playSequence = (seq: number[], isMuted = muted) => {
    clearAll();
    setPhase("playback");
    setUserStep(0);

    // Tempo tightens progressively as pattern lengthens
    const stepMs = Math.max(290, 520 - seq.length * 18);
    const holdMs = Math.round(stepMs * 0.56);

    seq.forEach((padId, i) => {
      const tOn = window.setTimeout(() => {
        setLitPad(padId);
        if (!isMuted) playTone(PADS[padId].freq);
      }, i * stepMs + 220);
      const tOff = window.setTimeout(() => {
        setLitPad(null);
      }, i * stepMs + 220 + holdMs);
      timersRef.current.push(tOn, tOff);
    });

    const tDone = window.setTimeout(() => {
      setPhase("player");
    }, seq.length * stepMs + 260);
    timersRef.current.push(tDone);
  };

  const startNew = () => {
    const first = [pickRandomPad()];
    setSequence(first);
    if (bestLevel < 1) setBestLevel(1);
    playSequence(first);
  };

  const handlePadTap = (padId: number) => {
    if (phase !== "player") return;
    setLitPad(padId);
    if (!muted) playTone(PADS[padId].freq);
    const clearLit = window.setTimeout(() => setLitPad(null), 180);
    timersRef.current.push(clearLit);

    if (sequence[userStep] === padId) {
      const nextStep = userStep + 1;
      if (nextStep >= sequence.length) {
        const nextSeq = [...sequence, pickRandomPad()];
        setSequence(nextSeq);
        if (nextSeq.length > bestLevel) setBestLevel(nextSeq.length);
        const tNext = window.setTimeout(() => playSequence(nextSeq), 420);
        timersRef.current.push(tNext);
      } else {
        setUserStep(nextStep);
      }
    } else {
      setPhase("gameover");
    }
  };

  return (
    <ClayCard className="mx-auto max-w-md space-y-5 text-center">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-[#ECE8FF] px-3.5 py-1 text-xs font-extrabold text-[#5537DF] dark:bg-[#2E2759] dark:text-[#C4B5FD]">
            Level: {sequence.length}
          </span>
          <span className="text-xs font-black text-[#593CE0] dark:text-[#C4B5FD]">
            Best: {bestLevel}
          </span>
        </div>
        <button
          type="button"
          onClick={() => setMuted((m) => !m)}
          className="cursor-pointer rounded-full bg-[#F4F1FF] px-3 py-1 text-xs font-extrabold text-[#5E597B] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
        >
          {muted ? "🔇 Muted" : "🔊 Sound On"}
        </button>
      </div>
      <p className="text-xs font-black text-[#5E597B] dark:text-[#B4AED6]">
        {phase === "playback"
          ? "Watch & remember the sequence…"
          : phase === "player"
            ? `Your turn (${userStep}/${sequence.length})`
            : phase === "gameover"
              ? `Game Over — Reached Level ${sequence.length}!`
              : "Press Start to play"}
      </p>

      <div
        className={`mx-auto grid max-w-[300px] grid-cols-2 gap-3.5 ${
          phase === "gameover" ? "animate-clay-shake" : ""
        }`}
      >
        {PADS.map((pad) => (
          <button
            key={pad.id}
            type="button"
            disabled={phase !== "player"}
            onClick={() => handlePadTap(pad.id)}
            aria-label={`${pad.label} pad`}
            className={`aspect-square cursor-pointer rounded-3xl transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C5CFC] disabled:cursor-default ${
              litPad === pad.id ? pad.lit : pad.idle
            }`}
          />
        ))}
      </div>

      <ClayButton onClick={startNew} className="w-full" withArrow>
        {phase === "idle" || phase === "gameover" ? "Start Simon Says" : "Restart"}
      </ClayButton>
    </ClayCard>
  );
}
