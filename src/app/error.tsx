"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RotateCcw } from "lucide-react";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";

export default function AppError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error("ClayTools route error:", error);
  }, [error]);

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6">
      <ClayCard padding="lg">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-[#FFE8F0] text-[#BE123C] shadow-[inset_0_2px_6px_rgba(255,255,255,0.85)] dark:bg-[#462134] dark:text-[#FDA4AF]">
          <AlertTriangle className="h-8 w-8" aria-hidden="true" />
        </div>
        <h1 className="mt-4 text-3xl font-black text-[#1E1B3A] dark:text-white">
          Something went wrong
        </h1>
        <p className="mt-2 text-sm font-semibold text-[#5E597B] dark:text-[#C5BFE3]">
          An unexpected error interrupted this page. Your saved favorites and
          preferences remain safely stored in your browser.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <ClayButton type="button" onClick={() => retry()}>
            <span className="inline-flex items-center gap-2">
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Try Again</span>
            </span>
          </ClayButton>
          <Link href="/">
            <ClayButton variant="secondary" withArrow>
              Back Home
            </ClayButton>
          </Link>
        </div>
      </ClayCard>
    </div>
  );
}
