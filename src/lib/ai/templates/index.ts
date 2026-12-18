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
  let rawOutput: string;
  if (MULTILINGUAL_IDS.has(tool.id)) {
    rawOutput = buildMultilingualToolOutput(tool.id, inputs);
  } else {
    switch (tool.category) {
      case "prompt-tools":
        rawOutput = buildPromptCategoryOutput(tool.id, inputs);
        break;
      case "google-flow-veo-tools":
        rawOutput = buildFlowVeoOutput(tool.id, inputs);
        break;
      case "video-production-tools":
        rawOutput = buildVideoProductionOutput(tool.id, inputs);
        break;
      case "youtube-social-tools":
        rawOutput = buildYoutubeSocialOutput(tool.id, inputs);
        break;
      case "hindi-creator-tools":
        rawOutput = buildHindiOutput(tool.id, inputs);
        break;
      default:
        rawOutput = "No template available for this category.";
    }
  }

  // If user selected a non-default Output Language on a non-multilingual template,
  // annotate clearly and transparently without fabricating fake translations.
  const outLang =
    typeof inputs.outputLanguage === "string" ? inputs.outputLanguage.trim() : "";
  const isDefaultLang =
    !outLang ||
    (tool.locale === "en" && outLang === "English") ||
    (tool.locale === "hi" && (outLang === "Hindi" || outLang === "Hinglish"));

  if (!MULTILINGUAL_IDS.has(tool.id) && !isDefaultLang) {
    return [
      `[Target Output Language: ${outLang}]`,
      rawOutput,
      "",
      `[Multilingual Note] Instant Template Mode delivers the verified structured blueprint above. Enable "AI Refinement" (Gemini) for full native-language generation in ${outLang}.`,
    ].join("\n");
  }

  return rawOutput;
}
