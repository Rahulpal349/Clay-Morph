"use client";

import React, { Suspense } from "react";
import type { ComponentType } from "react";
import { TOOLS_REGISTRY, getToolBySlug, toToolMetadata } from "@/config/tools.config";
import { ToolLayout } from "@/components/tools/ToolLayout";

// Static module-level lazy component map derived from TOOLS_REGISTRY
const TOOL_COMPONENT_MAP: Record<
  string,
  React.LazyExoticComponent<ComponentType>
> = Object.fromEntries(
  TOOLS_REGISTRY.map((entry) => [entry.slug, React.lazy(entry.component)])
);

function ToolWorkspaceSkeleton() {
  return (
    <div
      className="grid gap-6 md:grid-cols-2"
      aria-busy="true"
      aria-label="Loading tool"
    >
      <div className="clay-card h-72 animate-pulse p-6">
        <div className="h-5 w-32 rounded-full bg-[#ECE8FF] dark:bg-[#2F2859]" />
        <div className="mt-6 h-12 rounded-2xl bg-[#F4F2FF] dark:bg-[#252046]" />
        <div className="mt-4 h-12 rounded-2xl bg-[#F4F2FF] dark:bg-[#252046]" />
      </div>
      <div className="clay-card h-72 animate-pulse p-6">
        <div className="h-5 w-24 rounded-full bg-[#ECE8FF] dark:bg-[#2F2859]" />
        <div className="mt-6 h-28 rounded-[22px] bg-[#EFEAFF] dark:bg-[#2C2654]" />
      </div>
    </div>
  );
}

/**
 * Dynamically resolves and renders a tool directly from `TOOLS_REGISTRY`
 * so registering a new tool requires zero router/switch edits.
 */
export function ToolRenderer({ slug }: { slug: string }) {
  const tool = getToolBySlug(slug);
  const ToolComponent = TOOL_COMPONENT_MAP[slug];

  if (!tool || !ToolComponent) {
    return null;
  }

  return (
    <ToolLayout tool={toToolMetadata(tool)}>
      <Suspense fallback={<ToolWorkspaceSkeleton />}>
        <ToolComponent />
      </Suspense>
    </ToolLayout>
  );
}
