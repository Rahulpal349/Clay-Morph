"use client";

import Link from "next/link";
import { Clock } from "lucide-react";
import { getToolBySlug } from "@/config/tools.config";
import { useClay } from "@/components/providers/ClayProvider";
import { ToolCard } from "@/components/ui/ToolCard";

export function RecentToolsRow() {
  const { recentTools, hydrated } = useClay();

  const resolvedTools = recentTools
    .map((slug) => getToolBySlug(slug))
    .filter((tool): tool is NonNullable<typeof tool> => Boolean(tool));

  if (!hydrated) {
    return null;
  }

  return (
    <section aria-label="Recently used tools" className="mt-10">
      <div className="mb-4 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Clock className="h-5 w-5 text-[#7C5CFC]" aria-hidden="true" />
          <h2 className="text-xl font-black tracking-tight text-[#1E1B3A] dark:text-white">
            Recently Used
          </h2>
        </div>
        {resolvedTools.length > 0 && (
          <Link
            href="/settings"
            className="text-xs font-extrabold text-[#593CE0] hover:underline dark:text-[#C4B5FD]"
          >
            Manage history
          </Link>
        )}
      </div>

      {resolvedTools.length > 0 ? (
        <div className="grid gap-3 sm:gap-4 md:grid-cols-2 lg:grid-cols-3">
          {resolvedTools.slice(0, 6).map((tool, index) => (
            <div
              key={tool.slug}
              className={index >= 4 ? "hidden md:block" : undefined}
            >
              <ToolCard tool={tool} compact />
            </div>
          ))}
        </div>
      ) : (
        <div className="clay-card flex flex-col items-start justify-between gap-3 p-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-extrabold text-[#1E1B3A] dark:text-white">
              Your recent tools will appear right here
            </p>
            <p className="mt-0.5 text-xs font-semibold text-[#5E597B] dark:text-[#B4AED6]">
              Open any calculator or converter above — ClayTools remembers your
              recent tools locally on this device.
            </p>
          </div>
          <Link
            href="/tools/age-calculator"
            className="shrink-0 rounded-full bg-[#ECE8FF] px-4 py-2 text-xs font-extrabold text-[#5537DF] hover:bg-[#E1DBFF] dark:bg-[#2E2759] dark:text-[#C4B5FD]"
          >
            Try Age Calculator →
          </Link>
        </div>
      )}
    </section>
  );
}
