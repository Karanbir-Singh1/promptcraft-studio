import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit, getClientIp } from "@/lib/security/rate-limit";
import { sanitizeText } from "@/lib/security/sanitize";
import { contactRequestSchema } from "@/lib/validation/schemas";

export async function POST(request: NextRequest) {
  try {
    const ip = getClientIp(request.headers);
    const rate = await checkRateLimit(`contact:${ip}`, {
      limit: 5,
      windowSeconds: 300,
    });

    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many messages sent recently. Please try again in a few minutes." },
        { status: 429 }
      );
    }

    let rawBody: unknown;
    try {
      rawBody = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid JSON payload." },
        { status: 400 }
      );
    }

    const parsed = contactRequestSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message ||
            "Please check all required contact fields.",
        },
        { status: 400 }
      );
    }

    // Silent drop for automated honeypot fills
    if (parsed.data.honeypot && parsed.data.honeypot.trim().length > 0) {
      return NextResponse.json({
        success: true,
        message: "Thank you. Your message has been received.",
      });
    }

    const cleanSubmission = {
      name: sanitizeText(parsed.data.name, 100),
      email: sanitizeText(parsed.data.email, 160),
      category: parsed.data.category,
      subject: sanitizeText(parsed.data.subject, 150),
      message: sanitizeText(parsed.data.message, 3000),
      receivedAt: new Date().toISOString(),
    };

    const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
    if (webhookUrl) {
      try {
        await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            text: `[${cleanSubmission.category}] ${cleanSubmission.subject} — from ${cleanSubmission.name} (${cleanSubmission.email})\n\n${cleanSubmission.message}`,
          }),
          signal: AbortSignal.timeout(8000),
        });
      } catch {
        // Never fail user confirmation or log full message PII if optional webhook drops
      }
    }

    return NextResponse.json({
      success: true,
      message:
        "Thank you for reaching out. Your inquiry has been logged for review.",
    });
  } catch {
    return NextResponse.json(
      { error: "Could not submit your message right now. Please email us directly." },
      { status: 500 }
    );
  }
}
