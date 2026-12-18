import type { CategorySlug, Locale, ToolDefinition } from "@/types/tool";
import { PROMPT_TOOLS } from "./prompt-tools";
import { FLOW_VEO_TOOLS } from "./flow-veo-tools";
import { VIDEO_TOOLS } from "./video-tools";
import { YOUTUBE_SOCIAL_TOOLS } from "./youtube-social-tools";
import { HINDI_TOOLS } from "./hindi-tools";
import { MULTILINGUAL_TOOLS } from "./multilingual-tools";

export const ALL_TOOLS: ToolDefinition[] = [
  ...PROMPT_TOOLS,
  ...FLOW_VEO_TOOLS,
  ...VIDEO_TOOLS,
  ...YOUTUBE_SOCIAL_TOOLS,
  ...HINDI_TOOLS,
  ...MULTILINGUAL_TOOLS,
];

export function getPublishedTools(locale?: Locale): ToolDefinition[] {
  return ALL_TOOLS.filter((tool) => {
    if (tool.status !== "published") return false;
    if (locale && tool.locale !== locale) return false;
    return true;
  });
}

export function getGatedTools(): ToolDefinition[] {
  return ALL_TOOLS.filter((tool) => tool.status === "gated");
}

export function getToolById(id: string): ToolDefinition | undefined {
  return ALL_TOOLS.find((tool) => tool.id === id);
}

export function getPublishedToolBySlug(
  slug: string,
  locale: Locale
): ToolDefinition | undefined {
  return ALL_TOOLS.find(
    (tool) =>
      tool.status === "published" && tool.slug === slug && tool.locale === locale
  );
}

export function getToolsByCategory(
  category: CategorySlug,
  includeGated = false
): ToolDefinition[] {
  return ALL_TOOLS.filter(
    (tool) =>
      tool.category === category &&
      (includeGated ? true : tool.status === "published")
  );
}

export function getPopularTools(limit = 8): ToolDefinition[] {
  return getPublishedTools()
    .filter((t) => t.popular)
    .slice(0, limit);
}

export function getFeaturedToolsByCategory(
  category: CategorySlug,
  limit = 6
): ToolDefinition[] {
  return getPublishedTools()
    .filter((t) => t.category === category)
    .slice(0, limit);
}

export function getRelatedTools(tool: ToolDefinition): ToolDefinition[] {
  return tool.relatedTools
    .map((idOrSlug) =>
      ALL_TOOLS.find(
        (t) =>
          t.status === "published" &&
          (t.id === idOrSlug || t.slug === idOrSlug)
      )
    )
    .filter((t): t is ToolDefinition => Boolean(t));
}
