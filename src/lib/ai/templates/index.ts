import type { ToolDefinition } from "@/types/tool";
import { buildPromptCategoryOutput } from "./prompt-builders";
import { buildFlowVeoOutput } from "./flow-veo-builders";
import { buildVideoProductionOutput } from "./video-builders";
import { buildYoutubeSocialOutput } from "./youtube-builders";
import { buildHindiOutput } from "./hindi-builders";
import { buildMultilingualToolOutput } from "./multilingual-builders";

const MULTILINGUAL_IDS = new Set([
  "text-rewriter",
  "paragraph-generator",
  "grammar-correction",
  "text-summarizer",
  "sentence-expander",
  "professional-email-generator",
  "language-translator",
  "language-detection",
  "transliteration-tool",
  "vocabulary-builder",
  "sentence-simplifier",
  "formal-informal-converter",
  "multilingual-prompt-translator",
  "social-media-caption-generator",
  "blog-title-generator",
  "seo-meta-description-generator",
  "keyword-idea-generator",
  "chatgpt-prompt-generator",
  "gemini-prompt-generator",
  "claude-prompt-generator",
  "negative-prompt-generator",
  "prompt-template-builder",
]);

export function compileToolTemplate(
  tool: ToolDefinition,
  inputs: Record<string, string | boolean>
): string {
  if (MULTILINGUAL_IDS.has(tool.id)) {
    return buildMultilingualToolOutput(tool.id, inputs);
  }
  switch (tool.category) {
    case "prompt-tools":
      return buildPromptCategoryOutput(tool.id, inputs);
    case "google-flow-veo-tools":
      return buildFlowVeoOutput(tool.id, inputs);
    case "video-production-tools":
      return buildVideoProductionOutput(tool.id, inputs);
    case "youtube-social-tools":
      return buildYoutubeSocialOutput(tool.id, inputs);
    case "hindi-creator-tools":
      return buildHindiOutput(tool.id, inputs);
    default:
      return "No template available for this category.";
  }
}
