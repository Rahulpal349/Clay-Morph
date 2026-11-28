import { CATEGORY_MAP } from "@/config/categories.config";
import { TOOLS_REGISTRY, ToolMetadata } from "@/config/tools.config";

/**
 * Computes a fuzzy match score (>= 0). Higher scores mean stronger relevance.
 * Returns -1 when the query does not match the target.
 */
function fuzzySubsequenceScore(query: string, target: string): number {
  if (!query) return 0;
  let qi = 0;
  let consecutive = 0;
  let score = 0;

  for (let ti = 0; ti < target.length && qi < query.length; ti++) {
    if (target[ti] === query[qi]) {
      consecutive += 1;
      score += 2 + consecutive * 2;
      if (ti === 0 || target[ti - 1] === " " || target[ti - 1] === "-") {
        score += 4;
      }
      qi += 1;
    } else {
      consecutive = 0;
    }
  }

  return qi === query.length ? score : -1;
}

export interface ToolSearchMatch {
  tool: ToolMetadata;
  score: number;
}

/**
 * Searches all registered tools using exact, substring, keyword, and fuzzy matching.
 */
export function searchTools(
  query: string,
  tools: ToolMetadata[] = TOOLS_REGISTRY
): ToolSearchMatch[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return tools.map((tool) => ({ tool, score: tool.popular ? 10 : 1 }));
  }

  const tokens = normalized.split(/\s+/).filter(Boolean);
  const results: ToolSearchMatch[] = [];

  for (const tool of tools) {
    const name = tool.name.toLowerCase();
    const slug = tool.slug.toLowerCase();
    const shortDesc = tool.shortDescription.toLowerCase();
    const desc = tool.description.toLowerCase();
    const categoryName = CATEGORY_MAP[tool.category].name.toLowerCase();
    const keywords = tool.keywords.map((k) => k.toLowerCase());

    let totalScore = 0;
    let allTokensMatched = true;

    for (const token of tokens) {
      let tokenScore = -1;

      if (name === token || slug === token) {
        tokenScore = 140;
      } else if (name.startsWith(token)) {
        tokenScore = 110;
      } else if (name.includes(token)) {
        tokenScore = 90;
      } else if (keywords.some((k) => k === token)) {
        tokenScore = 85;
      } else if (keywords.some((k) => k.includes(token))) {
        tokenScore = 65;
      } else if (categoryName.includes(token)) {
        tokenScore = 50;
      } else if (shortDesc.includes(token) || desc.includes(token)) {
        tokenScore = 40;
      } else {
        const nameFuzzy = fuzzySubsequenceScore(token, name);
        const keywordFuzzy = Math.max(
          -1,
          ...keywords.map((k) => fuzzySubsequenceScore(token, k))
        );
        const bestFuzzy = Math.max(nameFuzzy, keywordFuzzy);
        if (bestFuzzy > 0) {
          tokenScore = Math.min(35, bestFuzzy);
        }
      }

      if (tokenScore < 0) {
        allTokensMatched = false;
        break;
      }

      totalScore += tokenScore;
    }

    if (allTokensMatched) {
      if (tool.popular) totalScore += 5;
      results.push({ tool, score: totalScore });
    }
  }

  return results.sort((a, b) => b.score - a.score);
}
