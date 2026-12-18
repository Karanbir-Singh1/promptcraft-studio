import { NextRequest, NextResponse } from "next/server";
import { getToolById } from "@/data/tools";
import { compileToolTemplate } from "@/lib/ai/templates";
import {
  GeminiServiceError,
  generateWithGemini,
  isGeminiConfigured,
} from "@/lib/ai/gemini";
import { checkRateLimit, getClientIp } from "@/lib/security/rate-limit";
import { checkContentSafety, sanitizeInputMap } from "@/lib/security/sanitize";
import { generateRequestSchema } from "@/lib/validation/schemas";

export async function POST(request: NextRequest) {
  try {
    const ip = getClientIp(request.headers);
    const rate = await checkRateLimit(`gen:${ip}`, {
      limit: 30,
      windowSeconds: 60,
    });

    if (!rate.allowed) {
      return NextResponse.json(
        {
          error:
            "Rate limit reached. Please wait a few seconds before generating again.",
        },
        {
          status: 429,
          headers: {
            "X-RateLimit-Limit": String(rate.limit),
            "X-RateLimit-Remaining": "0",
          },
        }
      );
    }

    let rawBody: unknown;
    try {
      rawBody = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid JSON request body." },
        { status: 400 }
      );
    }

    const parsed = generateRequestSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Invalid tool input payload.",
          details: parsed.error.issues.map((i) => i.message),
        },
        { status: 400 }
      );
    }

    const tool = getToolById(parsed.data.toolId);
    if (!tool || tool.status !== "published") {
      return NextResponse.json(
        { error: "Requested tool is not available." },
        { status: 404 }
      );
    }

    const cleanInputs = sanitizeInputMap(parsed.data.inputs);

    for (const field of tool.fields) {
      if (field.required) {
        const val = cleanInputs[field.name];
        if (typeof val !== "string" || !val.trim()) {
          return NextResponse.json(
            { error: `Please fill in the required field: ${field.label}.` },
            { status: 400 }
          );
        }
      }
    }

    const safety = checkContentSafety(cleanInputs);
    if (!safety.safe) {
      return NextResponse.json(
        { error: safety.reason || "Input violates acceptable use policy." },
        { status: 422 }
      );
    }

    const templateOutput = compileToolTemplate(tool, cleanInputs);

    if (parsed.data.mode === "template") {
      return NextResponse.json(
        {
          output: templateOutput,
          modeUsed: "template",
          modelUsed: null,
          notice: null,
        },
        {
          status: 200,
          headers: {
            "X-RateLimit-Remaining": String(rate.remaining),
          },
        }
      );
    }

    if (!isGeminiConfigured()) {
      return NextResponse.json(
        {
          output: templateOutput,
          modeUsed: "template-fallback",
          modelUsed: null,
          aiConfigured: false,
          notice:
            "AI Refinement mode is not configured on this server (GEMINI_API_KEY missing). Delivered instant structured template output instead.",
        },
        {
          status: 200,
          headers: {
            "X-RateLimit-Remaining": String(rate.remaining),
          },
        }
      );
    }

    try {
      const aiResult = await generateWithGemini({
        tool,
        inputs: cleanInputs,
        templateDraft: templateOutput,
      });

      return NextResponse.json(
        {
          output: aiResult.text,
          modeUsed: "ai",
          modelUsed: aiResult.model,
          aiConfigured: true,
          notice: null,
        },
        {
          status: 200,
          headers: {
            "X-RateLimit-Remaining": String(rate.remaining),
          },
        }
      );
    } catch (err) {
      const geminiErr = err instanceof GeminiServiceError ? err : null;
      const noticeByCode: Record<string, string> = {
        QUOTA_EXCEEDED:
          "Gemini API quota limit reached temporarily. Delivered instant structured template output as a safe fallback.",
        TIMEOUT:
          "Gemini AI request timed out. Delivered instant structured template output as a safe fallback.",
        AUTH_INVALID:
          "Server GEMINI_API_KEY was rejected by Google AI. Delivered instant structured template output as a safe fallback.",
        MODEL_UNAVAILABLE:
          "Configured Gemini model is unavailable. Delivered instant structured template output as a safe fallback.",
      };
      return NextResponse.json(
        {
          output: templateOutput,
          modeUsed: "template-fallback",
          modelUsed: null,
          aiConfigured: true,
          notice:
            (geminiErr && noticeByCode[geminiErr.code]) ||
            "AI provider timed out or returned an error. Delivered instant structured template output as a safe fallback.",
        },
        {
          status: 200,
          headers: {
            "X-RateLimit-Remaining": String(rate.remaining),
          },
        }
      );
    }
  } catch {
    return NextResponse.json(
      { error: "Unexpected server error while processing request." },
      { status: 500 }
    );
  }
}
