import type { ToolDefinition } from "@/types/tool";
import { buildPromptCategoryOutput } from "./prompt-builders";
import { buildFlowVeoOutput } from "./flow-veo-builders";
import { buildVideoProductionOutput } from "./video-builders";
import { buildYoutubeSocialOutput } from "./youtube-builders";
import { buildHindiOutput } from "./hindi-builders";

export function compileToolTemplate(
  tool: ToolDefinition,
  inputs: Record<string, string | boolean>
): string {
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
