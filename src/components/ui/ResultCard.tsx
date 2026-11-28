"use client";

import React, { useState } from "react";
import { Check, RotateCcw, Share2 } from "lucide-react";
import { CopyButton } from "@/components/ui/CopyButton";

interface ResultCardProps {
  title?: string;
  badge?: React.ReactNode;
  primaryDisplay: React.ReactNode;
  subtitle?: React.ReactNode;
  copyText?: string;
  shareTitle?: string;
  shareText?: string;
  onReset?: () => void;
  hasError?: boolean;
  emptyMessage?: string;
  children?: React.ReactNode;
}

export function ResultCard({
  title = "Result",
  badge,
  primaryDisplay,
  subtitle,
  copyText = "",
  shareTitle = "ClayTools Result",
  shareText,
  onReset,
  hasError = false,
  emptyMessage = "Enter values on the left to see your live result.",
  children,
}: ResultCardProps) {
  const [shared, setShared] = useState(false);

  const handleShare = async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    const text = shareText || copyText || shareTitle;

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title: shareTitle, text, url });
        return;
      } catch {
        // User canceled or native share unsupported; fall back to clipboard
      }
    }

    if (url) {
      try {
        await navigator.clipboard.writeText(
          copyText ? `${text}\n${url}` : url
        );
      } catch {
        // Ignore
      }
      setShared(true);
      window.setTimeout(() => setShared(false), 1800);
    }
  };

  return (
    <section
      aria-live="polite"
      aria-label={title}
      className="clay-card relative overflow-hidden p-5 sm:p-7"
    >
      {/* Subtle decorative clay glow in top-right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-[#7C5CFC]/10 blur-2xl dark:bg-[#7C5CFC]/18"
      />

      <div className="relative flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-extrabold tracking-wider text-[#7D779C] uppercase dark:text-[#A39DC7]">
          {title}
        </span>
        {badge}
      </div>

      {hasError ? (
        <div className="mt-5 rounded-2xl border border-[#7C5CFC]/15 bg-[#F8F6FF] p-5 text-center text-sm font-bold text-[#6F6B8A] dark:border-[#A78BFA]/15 dark:bg-[#191632] dark:text-[#A9A2CC]">
          {emptyMessage}
        </div>
      ) : (
        <div key={copyText || "active"} className="animate-clay-reveal relative mt-4">
          <div className="rounded-[22px] bg-gradient-to-br from-[#F4F0FF] via-[#EFEAFF] to-[#E9E2FF] p-5 shadow-[inset_0_2px_6px_rgba(255,255,255,0.9),0_8px_20px_-12px_rgba(124,92,252,0.28)] sm:p-6 dark:from-[#2A2450] dark:via-[#241F46] dark:to-[#1F1A3D] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
            <div className="text-3xl leading-tight font-black tracking-tight text-[#1E1B3A] sm:text-4xl dark:text-white">
              {primaryDisplay}
            </div>
            {subtitle && (
              <div className="mt-2 text-sm font-bold text-[#5D5780] dark:text-[#C5BFE3]">
                {subtitle}
              </div>
            )}
          </div>

          {children && <div className="mt-5">{children}</div>}
        </div>
      )}

      {/* Action buttons: Copy Result, Share, Reset */}
      <div className="relative mt-5 flex flex-wrap items-center gap-2.5 border-t border-[#7C5CFC]/10 pt-4 dark:border-[#A78BFA]/12">
        <CopyButton text={copyText} disabled={hasError || !copyText} />

        <button
          type="button"
          onClick={handleShare}
          className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full bg-white px-4 text-xs font-extrabold text-[#4F4A6D] shadow-[0_6px_14px_-6px_rgba(74,58,160,0.16)] ring-1 ring-[#7C5CFC]/12 transition-all hover:bg-[#F7F5FF] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C5CFC] dark:bg-[#2A254B] dark:text-[#DAD4F4] dark:ring-[#A78BFA]/20 dark:hover:bg-[#322C59]"
        >
          {shared ? (
            <Check className="h-3.5 w-3.5 text-[#16A34A]" aria-hidden="true" />
          ) : (
            <Share2 className="h-3.5 w-3.5 text-[#7C5CFC]" aria-hidden="true" />
          )}
          <span>{shared ? "Link Copied!" : "Share"}</span>
        </button>

        {onReset && (
          <button
            type="button"
            onClick={onReset}
            className="ml-auto inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full px-3.5 text-xs font-extrabold text-[#746E94] transition-all hover:bg-[#F3F0FF] hover:text-[#1E1B3A] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C5CFC] dark:text-[#A8A2CA] dark:hover:bg-[#2A254B] dark:hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        )}
      </div>
    </section>
  );
}
