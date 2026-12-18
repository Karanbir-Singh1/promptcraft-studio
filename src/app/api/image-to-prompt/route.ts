import { NextRequest, NextResponse } from "next/server";
import { analyzeImageWithGemini, isGeminiConfigured } from "@/lib/ai/gemini";
import { checkRateLimit, getClientIp } from "@/lib/security/rate-limit";
import { checkContentSafety, sanitizeText } from "@/lib/security/sanitize";
import { imageToPromptFormSchema } from "@/lib/validation/schemas";

const MAX_IMAGE_BYTES = 4 * 1024 * 1024; // 4 MB

type SupportedMime = "image/jpeg" | "image/png" | "image/webp";

function detectMimeByMagicBytes(buf: Buffer): SupportedMime | null {
  if (buf.length < 12) return null;

  // JPEG: FF D8 FF
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return "image/jpeg";
  }
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47 &&
    buf[4] === 0x0d &&
    buf[5] === 0x0a &&
    buf[6] === 0x1a &&
    buf[7] === 0x0a
  ) {
    return "image/png";
  }
  // WEBP: RIFF....WEBP
  if (
    buf.subarray(0, 4).toString("ascii") === "RIFF" &&
    buf.subarray(8, 12).toString("ascii") === "WEBP"
  ) {
    return "image/webp";
  }

  return null;
}

export async function POST(request: NextRequest) {
  try {
    const ip = getClientIp(request.headers);
    const rate = await checkRateLimit(`img2prompt:${ip}`, {
      limit: 12,
      windowSeconds: 60,
    });

    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Upload rate limit reached. Please wait a minute and retry." },
        { status: 429 }
      );
    }

    let formData: FormData;
    try {
      formData = await request.formData();
    } catch {
      return NextResponse.json(
        { error: "Expected multipart/form-data upload." },
        { status: 400 }
      );
    }

    const parsedMeta = imageToPromptFormSchema.safeParse({
      hasPermission: String(formData.get("hasPermission") ?? ""),
      targetFormat: sanitizeText(formData.get("targetFormat"), 120),
      focusNotes: sanitizeText(formData.get("focusNotes"), 500),
      dominantColors: sanitizeText(formData.get("dominantColors"), 200),
      aspectRatioLabel: sanitizeText(formData.get("aspectRatioLabel"), 40),
    });

    if (!parsedMeta.success) {
      return NextResponse.json(
        {
          error:
            parsedMeta.error.issues[0]?.message ||
            "Invalid form submission parameters.",
        },
        { status: 400 }
      );
    }

    const safety = checkContentSafety({
      focusNotes: parsedMeta.data.focusNotes ?? "",
    });
    if (!safety.safe) {
      return NextResponse.json(
        { error: safety.reason || "Request blocked by safety guidelines." },
        { status: 422 }
      );
    }

    const fileEntry = formData.get("image");
    if (!(fileEntry instanceof File)) {
      return NextResponse.json(
        { error: "Please attach a JPG, PNG, or WebP image file." },
        { status: 400 }
      );
    }

    if (fileEntry.size <= 0 || fileEntry.size > MAX_IMAGE_BYTES) {
      return NextResponse.json(
        { error: "Image must be between 1 byte and 4 MB." },
        { status: 400 }
      );
    }

    const allowedDeclared = ["image/jpeg", "image/png", "image/webp"];
    if (!allowedDeclared.includes(fileEntry.type)) {
      return NextResponse.json(
        { error: "Unsupported MIME type. Only JPG, PNG, and WebP are accepted." },
        { status: 400 }
      );
    }

    const arrayBuffer = await fileEntry.arrayBuffer();
    let buffer: Buffer | null = Buffer.from(arrayBuffer);

    const detectedMime = detectMimeByMagicBytes(buffer);
    if (!detectedMime) {
      buffer = null;
      return NextResponse.json(
        { error: "File signature does not match a valid JPG, PNG, or WebP image." },
        { status: 400 }
      );
    }

    const paletteNote = parsedMeta.data.dominantColors
      ? `Dominant palette: ${parsedMeta.data.dominantColors}.`
      : "";
    const arNote = parsedMeta.data.aspectRatioLabel
      ? `Framing ratio: ${parsedMeta.data.aspectRatioLabel}.`
      : "";

    const fallbackPrompt = [
      `[${parsedMeta.data.targetFormat} — Metadata & Structured Draft]`,
      "",
      `Editorial visual composition (${detectedMime.replace("image/", "").toUpperCase()}${arNote ? `, ${arNote}` : ""}).`,
      parsedMeta.data.focusNotes
        ? `Subject & scene emphasis: ${parsedMeta.data.focusNotes}.`
        : "Subject & scene emphasis: [Add primary subject, pose, and material details here].",
      paletteNote || "Color palette: balanced natural tonal range.",
      "Lighting & optics: motivated directional light with natural shadow falloff, crisp foreground texture, clean uncluttered composition.",
    ]
      .filter(Boolean)
      .join("\n");

    if (isGeminiConfigured()) {
      try {
        const visionResult = await analyzeImageWithGemini({
          imageBytes: buffer,
          mimeType: detectedMime,
          targetFormat: parsedMeta.data.targetFormat,
          focusNotes: parsedMeta.data.focusNotes,
        });
        buffer = null;
        return NextResponse.json({
          output: visionResult.text,
          modeUsed: "ai-vision",
          modelUsed: visionResult.model,
          notice: "Uploaded image was analyzed in memory and immediately discarded.",
        });
      } catch {
        buffer = null;
        return NextResponse.json({
          output: fallbackPrompt,
          modeUsed: "template-fallback",
          modelUsed: null,
          notice:
            "Vision AI call failed or timed out. Generated a structured prompt scaffold from extracted palette, aspect ratio, and your notes. Image discarded.",
        });
      }
    }

    buffer = null;
    return NextResponse.json({
      output: fallbackPrompt,
      modeUsed: "template-fallback",
      modelUsed: null,
      notice:
        "Gemini Vision API key is not configured on this server. Generated a structured prompt scaffold from extracted color palette, aspect ratio, and your notes. Image discarded.",
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to process image upload right now." },
      { status: 500 }
    );
  }
}
