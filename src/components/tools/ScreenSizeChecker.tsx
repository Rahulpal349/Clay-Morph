"use client";

import { useEffect, useState } from "react";
import { MonitorSmartphone } from "lucide-react";
import { ResultCard } from "@/components/ui/ResultCard";

interface Metrics {
  vw: number;
  vh: number;
  sw: number;
  sh: number;
  dpr: number;
}

export default function ScreenSizeChecker() {
  const [metrics, setMetrics] = useState<Metrics | null>(null);

  useEffect(() => {
    const read = () => ({
      vw: window.innerWidth,
      vh: window.innerHeight,
      sw: window.screen.width,
      sh: window.screen.height,
      dpr: Number(window.devicePixelRatio.toFixed(2)),
    });
    const raf = window.requestAnimationFrame(() => setMetrics(read()));
    const onResize = () => setMetrics(read());
    window.addEventListener("resize", onResize);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const deviceTier = metrics
    ? metrics.vw < 640
      ? "Mobile (< 640px)"
      : metrics.vw < 1024
        ? "Tablet (640px – 1023px)"
        : "Desktop (1024px+)"
    : "Measuring…";

  return (
    <ResultCard
      title="Live Display & Viewport Inspector"
      copyText={
        metrics
          ? `Viewport: ${metrics.vw}x${metrics.vh}px | Screen: ${metrics.sw}x${metrics.sh}px | DPR: ${metrics.dpr}x`
          : ""
      }
      badge={
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECE8FF] px-3 py-1 text-xs font-extrabold text-[#5537DF] dark:bg-[#2E2759] dark:text-[#C4B5FD]">
          <MonitorSmartphone className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{deviceTier}</span>
        </span>
      }
      primaryDisplay={
        metrics ? (
          <span className="tabular-nums">
            {metrics.vw} × {metrics.vh} px
          </span>
        ) : (
          "—"
        )
      }
      subtitle="Resize your browser window or rotate your phone/tablet to watch live updates."
    >
      {metrics && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {[
            { label: "Screen Resolution", val: `${metrics.sw} × ${metrics.sh}` },
            { label: "Pixel Ratio (DPR)", val: `${metrics.dpr}x` },
            { label: "Orientation", val: metrics.vw >= metrics.vh ? "Landscape" : "Portrait" },
          ].map((m) => (
            <div key={m.label} className="rounded-2xl bg-[#F8F6FF] p-3.5 dark:bg-[#1B1735]">
              <p className="text-[11px] font-extrabold text-[#615B80] dark:text-[#B4AED6]">
                {m.label}
              </p>
              <p className="mt-1 text-sm font-black text-[#1E1B3A] tabular-nums dark:text-white">
                {m.val}
              </p>
            </div>
          ))}
        </div>
      )}
    </ResultCard>
  );
}
