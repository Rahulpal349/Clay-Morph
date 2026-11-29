import type { ComponentType } from "react";
import type { AccentTheme, CategoryId } from "@/config/categories.config";
import { CALCULATOR_TOOLS } from "@/config/registry/calculators";
import { CONVERTER_TOOLS } from "@/config/registry/converters";
import { FUN_COGNITIVE_VISION_TOOLS } from "@/config/registry/fun-cognitive-vision";
import { FUN_GAMES_TOOLS } from "@/config/registry/fun-games";
import { FUN_PERSONALITY_DATE_TOOLS } from "@/config/registry/fun-personality-date";
import { FUN_PICKERS_CREATIVE_TOOLS } from "@/config/registry/fun-pickers-creative";
import { FUN_UTILITIES_TRACKERS_TOOLS } from "@/config/registry/fun-utilities-trackers";
import { TEXT_GENERATOR_TIME_TOOLS } from "@/config/registry/text-generators-time";

/**
 * Central Tools Registry for ClayTools.
 *
 * Adding a new tool requires ONLY:
 * 1. Creating one self-contained client component in `src/components/tools/<ToolName>.tsx`
 * 2. Adding one entry object to the registry list.
 *
 * The Home page, Category pages, Instant Search, Sitemap, Related Tools, and Tool routes
 * update automatically from this single source of truth.
 */

export interface ToolFormula {
  title: string;
  expression: string;
  notes?: string;
}

export interface ToolFaq {
  question: string;
  answer: string;
}

export interface ToolMetadata {
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  category: CategoryId;
  /** Primary visual emoji / glyph shown inside the clay badge */
  icon: string;
  /** Pastel clay theme tint */
  color: AccentTheme;
  keywords: string[];
  popular?: boolean;
  howItWorks: string[];
  formula?: ToolFormula;
  faqs: ToolFaq[];
  relatedSlugs?: string[];
}

export interface ToolDefinition extends ToolMetadata {
  /** Lazy component loader so adding a tool needs zero edits to any router/switch */
  component: () => Promise<{ default: ComponentType }>;
}

export const TOOLS_REGISTRY: ToolDefinition[] = [
  ...CALCULATOR_TOOLS,
  ...CONVERTER_TOOLS,
  ...TEXT_GENERATOR_TIME_TOOLS,
  ...FUN_PERSONALITY_DATE_TOOLS,
  ...FUN_GAMES_TOOLS,
  ...FUN_COGNITIVE_VISION_TOOLS,
  ...FUN_PICKERS_CREATIVE_TOOLS,
  ...FUN_UTILITIES_TRACKERS_TOOLS,
];

export function toToolMetadata(tool: ToolDefinition): ToolMetadata {
  const { component: _omit, ...meta } = tool;
  void _omit;
  return meta;
}

export function getToolBySlug(slug: string): ToolDefinition | undefined {
  return TOOLS_REGISTRY.find((tool) => tool.slug === slug);
}

export function getToolsByCategory(categoryId: CategoryId): ToolMetadata[] {
  return TOOLS_REGISTRY.filter((tool) => tool.category === categoryId).map(
    toToolMetadata
  );
}

export function getPopularTools(): ToolMetadata[] {
  return TOOLS_REGISTRY.filter((tool) => tool.popular).map(toToolMetadata);
}

export function getRelatedTools(
  tool: ToolMetadata,
  limit = 3
): ToolMetadata[] {
  const explicit = (tool.relatedSlugs ?? [])
    .map((slug) => getToolBySlug(slug))
    .filter((item): item is ToolDefinition => Boolean(item && item.slug !== tool.slug));

  const sameCategory = TOOLS_REGISTRY.filter(
    (item) =>
      item.slug !== tool.slug &&
      item.category === tool.category &&
      !explicit.some((e) => e.slug === item.slug)
  );

  const others = TOOLS_REGISTRY.filter(
    (item) =>
      item.slug !== tool.slug &&
      item.category !== tool.category &&
      !explicit.some((e) => e.slug === item.slug)
  );

  return [...explicit, ...sameCategory, ...others]
    .slice(0, limit)
    .map(toToolMetadata);
}
