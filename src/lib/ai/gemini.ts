import "server-only";
import { GoogleGenAI } from "@google/genai";
import type { ToolDefinition } from "@/types/tool";

const DEFAULT_MODEL = "gemini-2.5-flash";
const FALLBACK_MODEL = "gemini-2.0-flash";

export type GeminiErrorCode =
  | "API_KEY_MISSING"
  | "AUTH_INVALID"
  | "QUOTA_EXCEEDED"
  | "TIMEOUT"
  | "MODEL_UNAVAILABLE"
  | "PROVIDER_ERROR";

export class GeminiServiceError extends Error {
  code: GeminiErrorCode;
  constructor(code: GeminiErrorCode, message: string) {
    super(message);
    this.name = "GeminiServiceError";
    this.code = code;
  }
}

export function isGeminiConfigured(): boolean {
  return Boolean(process.env.GEMINI_API_KEY?.trim());
}

export function getGeminiModelName(): string {
  return process.env.GEMINI_MODEL?.trim() || DEFAULT_MODEL;
}

function classifyGeminiError(err: unknown): GeminiServiceError {
  if (err instanceof GeminiServiceError) return err;
  const msg = err instanceof Error ? err.message : String(err);
  const lower = msg.toLowerCase();

  if (lower.includes("abort") || lower.includes("timeout")) {
    return new GeminiServiceError(
      "TIMEOUT",
      "Gemini request timed out before returning a response."
    );
  }
  if (lower.includes("429") || lower.includes("quota") || lower.includes("resource_exhausted")) {
    return new GeminiServiceError(
      "QUOTA_EXCEEDED",
      "Gemini API rate limit or quota was exceeded. Please try again shortly."
    );
  }
  if (lower.includes("401") || lower.includes("403") || lower.includes("api_key_invalid") || lower.includes("api key not valid")) {
    return new GeminiServiceError(
      "AUTH_INVALID",
      "Configured GEMINI_API_KEY was rejected by Google AI."
    );
  }
  if (lower.includes("404") || lower.includes("not found") || lower.includes("model")) {
    return new GeminiServiceError(
      "MODEL_UNAVAILABLE",
      "Configured Gemini model is unavailable on this account."
    );
  }
  return new GeminiServiceError("PROVIDER_ERROR", "Gemini AI provider returned an unexpected error.");
}

async function callWithModelFallback(
  ai: GoogleGenAI,
  primaryModel: string,
  invoke: (model: string) => Promise<string | undefined>
): Promise<{ text: string; model: string }> {
  try {
    const text = (await invoke(primaryModel))?.trim();
    if (!text) {
      throw new GeminiServiceError("PROVIDER_ERROR", "Gemini returned an empty response.");
    }
    return { text, model: primaryModel };
  } catch (err) {
    const classified = classifyGeminiError(err);
    if (
      classified.code === "MODEL_UNAVAILABLE" &&
      primaryModel !== FALLBACK_MODEL
    ) {
      try {
        const text = (await invoke(FALLBACK_MODEL))?.trim();
        if (!text) {
          throw new GeminiServiceError("PROVIDER_ERROR", "Gemini fallback returned an empty response.");
        }
        return { text, model: FALLBACK_MODEL };
      } catch (fallbackErr) {
        throw classifyGeminiError(fallbackErr);
      }
    }
    throw classified;
  }
}

export async function generateWithGemini(params: {
  tool: ToolDefinition;
  inputs: Record<string, string | boolean>;
  templateDraft: string;
}): Promise<{ text: string; model: string }> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw new GeminiServiceError(
      "API_KEY_MISSING",
      "GEMINI_API_KEY is not configured on this server."
    );
  }

  const ai = new GoogleGenAI({ apiKey });
  const primaryModel = getGeminiModelName();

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

  const isTranslationTool =
    params.tool.id === "language-translator" ||
    params.tool.id === "multilingual-prompt-translator";

  const systemInstruction = [
    "You are an expert multilingual AI creator workflow specialist, prompt engineer, translator, and editor supporting 14 international languages plus Hinglish.",
    "Follow the user's tool specifications accurately. Never invent statistics, search volumes, fake testimonials, or external URLs.",
    "Output clean, directly usable text with no meta-chatter or preamble.",
    isTranslationTool
      ? `Return ONLY the accurate, natural translation in ${requestedOutputLang || "the requested target language"}—never output instructions on how to translate. Keep technical tokens like --ar, {{variables}}, and [TAGS] completely untouched.`
      : "",
    requestedInputLang ? `The user's source input is in ${requestedInputLang}.` : "",
    requestedOutputLang && !isTranslationTool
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

  const promptContent = isTranslationTool
    ? [
        `Tool: ${params.tool.name}`,
        `Target Language: ${requestedOutputLang || "English"}`,
        `User Inputs:\n${JSON.stringify(params.inputs, null, 2)}`,
        "Produce ONLY the natural translated result.",
      ].join("\n\n")
    : [
        `Tool: ${params.tool.name} (${params.tool.locale.toUpperCase()})`,
        `User Inputs:\n${JSON.stringify(params.inputs, null, 2)}`,
        `Baseline Structured Draft:\n${params.templateDraft}`,
        "Refine and elevate this output with natural specificity, vivid concrete details, and tight formatting.",
      ].join("\n\n");

  return callWithModelFallback(ai, primaryModel, async (model) => {
    const response = await ai.models.generateContent({
      model,
      contents: promptContent,
      config: {
        systemInstruction,
        temperature: isTranslationTool ? 0.3 : 0.65,
        maxOutputTokens: 1600,
        abortSignal: AbortSignal.timeout(20_000),
      },
    });
    return response.text;
  });
}

export async function analyzeImageWithGemini(params: {
  imageBytes: Buffer;
  mimeType: "image/jpeg" | "image/png" | "image/webp";
  targetFormat: string;
  focusNotes?: string;
}): Promise<{ text: string; model: string }> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw new GeminiServiceError(
      "API_KEY_MISSING",
      "GEMINI_API_KEY is not configured on this server."
    );
  }

  const ai = new GoogleGenAI({ apiKey });
  const primaryModel = getGeminiModelName();

  const prompt = [
    `Analyze this reference image and produce a clean, production-ready ${params.targetFormat} prompt.`,
    "Describe: (1) Primary subject & material textures, (2) Setting & depth, (3) Camera angle, lens feel & framing, (4) Lighting direction & color palette.",
    "Do not identify private individuals by name. Keep output concise, practical, and free of buzzword spam.",
    params.focusNotes ? `User focus note: ${params.focusNotes}` : "",
  ]
    .filter(Boolean)
    .join(" ");

  return callWithModelFallback(ai, primaryModel, async (model) => {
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
    return response.text;
  });
}
