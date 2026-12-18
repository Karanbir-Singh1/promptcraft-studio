import "server-only";
import { GoogleGenAI } from "@google/genai";
import type { ToolDefinition } from "@/types/tool";

const DEFAULT_MODEL = "gemini-2.5-flash";

export function isGeminiConfigured(): boolean {
  return Boolean(process.env.GEMINI_API_KEY?.trim());
}

export function getGeminiModelName(): string {
  return process.env.GEMINI_MODEL?.trim() || DEFAULT_MODEL;
}

export async function generateWithGemini(params: {
  tool: ToolDefinition;
  inputs: Record<string, string | boolean>;
  templateDraft: string;
}): Promise<{ text: string; model: string }> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY_NOT_CONFIGURED");
  }

  const ai = new GoogleGenAI({ apiKey });
  const model = getGeminiModelName();

  const requestedOutputLang =
    typeof params.inputs.outputLanguage === "string" &&
    params.inputs.outputLanguage.trim()
      ? params.inputs.outputLanguage.trim()
      : typeof params.inputs.targetLanguage === "string" &&
          params.inputs.targetLanguage.trim()
        ? params.inputs.targetLanguage.trim()
        : null;

  const requestedInputLang =
    typeof params.inputs.inputLanguage === "string" &&
    params.inputs.inputLanguage.trim() &&
    params.inputs.inputLanguage !== "Auto-detect"
      ? params.inputs.inputLanguage.trim()
      : null;

  const systemInstruction = [
    "You are an expert multilingual AI creator workflow specialist, prompt engineer, translator, and editor supporting 14 international languages plus Hinglish.",
    "Follow the user's tool specifications accurately. Never invent statistics, search volumes, fake testimonials, or external URLs.",
    "Output clean, directly usable text with no meta-chatter or preamble.",
    requestedInputLang ? `The user's source input is in ${requestedInputLang}.` : "",
    requestedOutputLang
      ? `Write the ENTIRE deliverable naturally, fluently, and idiomatically in ${requestedOutputLang}. Do not leave headings or body prose untranslated unless they are technical model flags (like --ar 16:9).`
      : "",
    params.tool.category === "google-flow-veo-tools"
      ? "For Veo 3.1 / Google Flow prompts: put cinematography first, then subject, single clear action, setting, lighting; separate spoken Dialogue in quotes, SFX:, and Ambient noise:; reframe exclusions positively; never imply affiliation with Google."
      : "",
    params.tool.id === "script-to-video-prompts"
      ? 'Return ONLY valid JSON matching {"scenes": [{"id": string, "sceneNumber": number, "duration": string, "sceneDescription": string, "visualPrompt": string, "cameraMovement": string, "characterDetails": string, "narration": string, "dialogue": string, "soundEffects": string, "transition": string}]}.'
      : "",
    params.tool.id === "hindi-video-prompt-generator"
      ? "Translate the Hindi/Hinglish scene description into crisp English visual cinematography prose for Veo/Google Flow, keeping any optional Hindi dialogue cleanly separated in Devanagari or Roman Hindi as supplied."
      : "",
  ]
    .filter(Boolean)
    .join(" ");

  const promptContent = [
    `Tool: ${params.tool.name} (${params.tool.locale.toUpperCase()})`,
    `User Inputs:\n${JSON.stringify(params.inputs, null, 2)}`,
    `Baseline Structured Draft:\n${params.templateDraft}`,
    "Refine and elevate this output with natural specificity, vivid concrete details, and tight formatting.",
  ].join("\n\n");

  const response = await ai.models.generateContent({
    model,
    contents: promptContent,
    config: {
      systemInstruction,
      temperature: 0.65,
      maxOutputTokens: 1600,
      abortSignal: AbortSignal.timeout(20_000),
    },
  });

  const text = response.text?.trim();
  if (!text) {
    throw new Error("EMPTY_GEMINI_RESPONSE");
  }

  return { text, model };
}

export async function analyzeImageWithGemini(params: {
  imageBytes: Buffer;
  mimeType: "image/jpeg" | "image/png" | "image/webp";
  targetFormat: string;
  focusNotes?: string;
}): Promise<{ text: string; model: string }> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY_NOT_CONFIGURED");
  }

  const ai = new GoogleGenAI({ apiKey });
  const model = getGeminiModelName();

  const prompt = [
    `Analyze this reference image and produce a clean, production-ready ${params.targetFormat} prompt.`,
    "Describe: (1) Primary subject & material textures, (2) Setting & depth, (3) Camera angle, lens feel & framing, (4) Lighting direction & color palette.",
    "Do not identify private individuals by name. Keep output concise, practical, and free of buzzword spam.",
    params.focusNotes ? `User focus note: ${params.focusNotes}` : "",
  ]
    .filter(Boolean)
    .join(" ");

  const response = await ai.models.generateContent({
    model,
    contents: [
      {
        role: "user",
        parts: [
          {
            inlineData: {
              mimeType: params.mimeType,
              data: params.imageBytes.toString("base64"),
            },
          },
          { text: prompt },
        ],
      },
    ],
    config: {
      temperature: 0.4,
      maxOutputTokens: 800,
      abortSignal: AbortSignal.timeout(20_000),
    },
  });

  const text = response.text?.trim();
  if (!text) {
    throw new Error("EMPTY_GEMINI_RESPONSE");
  }
  return { text, model };
}
