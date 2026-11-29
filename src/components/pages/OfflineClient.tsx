"use client";

import Link from "next/link";
import { RotateCcw, WifiOff } from "lucide-react";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";

export function OfflineClient() {
  return (
    <div className="mx-auto max-w-xl px-4 py-14 text-center sm:px-6">
      <ClayCard padding="lg">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-[#ECE8FF] text-[#5537DF] shadow-[inset_0_2px_6px_rgba(255,255,255,0.85)] dark:bg-[#2E2759] dark:text-[#C4B5FD]">
          <WifiOff className="h-8 w-8" aria-hidden="true" />
        </div>

        <h1 className="mt-4 text-2xl font-black text-[#1E1B3A] sm:text-3xl dark:text-white">
          You&apos;re Currently Offline
        </h1>
        <p className="mt-2 text-sm leading-relaxed font-semibold text-[#5E597B] dark:text-[#B4AED6]">
          This page hasn&apos;t been cached on your device yet. Tools and pages
          you&apos;ve visited before continue running offline right in your
          browser.
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <ClayButton type="button" onClick={() => window.location.reload()}>
            <span className="inline-flex items-center gap-2">
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Retry Connection</span>
            </span>
          </ClayButton>
          <Link href="/">
            <ClayButton variant="secondary" withArrow>
              Go Home
            </ClayButton>
          </Link>
        </div>
      </ClayCard>
    </div>
  );
}
