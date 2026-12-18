import { describe, expect, it } from "vitest";
import {
  checkContentSafety,
  escapeHtml,
  sanitizeInputMap,
  sanitizeText,
} from "@/lib/security/sanitize";
import { checkRateLimit } from "@/lib/security/rate-limit";
import {
  contactRequestSchema,
  generateRequestSchema,
} from "@/lib/validation/schemas";

describe("Security, Sanitization & Validation", () => {
  it("strips dangerous control characters and enforces max length", () => {
    const dirty = "Hello\u0000\u0007 World  ";
    expect(sanitizeText(dirty, 50)).toBe("Hello World");
    expect(sanitizeText("a".repeat(100), 10)).toHaveLength(10);
  });

  it("escapes HTML special characters safely", () => {
    expect(escapeHtml(`<script>alert("xss")</script>`)).toBe(
      "&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;"
    );
  });

  it("blocks deepfake, impersonation, and harmful safety violations", () => {
    const unsafe1 = checkContentSafety({
      goal: "Create a deepfake face swap of a celebrity",
    });
    expect(unsafe1.safe).toBe(false);

    const unsafe2 = checkContentSafety({
      goal: "Write a phishing email scam script",
    });
    expect(unsafe2.safe).toBe(false);

    const safe = checkContentSafety({
      goal: "Write a documentary intro about solar thermal energy",
    });
    expect(safe.safe).toBe(true);
  });

  it("validates generate and contact schemas with Zod", () => {
    expect(
      generateRequestSchema.safeParse({
        toolId: "ai-prompt-generator",
        mode: "template",
        locale: "en",
        inputs: { goal: "Outline a video" },
      }).success
    ).toBe(true);

    expect(
      generateRequestSchema.safeParse({
        toolId: "",
        mode: "invalid",
        inputs: {},
      }).success
    ).toBe(false);

    expect(
      contactRequestSchema.safeParse({
        name: "A",
        email: "bad-email",
        category: "Bug Report",
        subject: "Hi",
        message: "short",
      }).success
    ).toBe(false);
  });

  it("enforces sliding-window in-memory rate limits cleanly", async () => {
    const id = `test-rl-${Date.now()}`;
    const r1 = await checkRateLimit(id, { limit: 2, windowSeconds: 60 });
    const r2 = await checkRateLimit(id, { limit: 2, windowSeconds: 60 });
    const r3 = await checkRateLimit(id, { limit: 2, windowSeconds: 60 });
    expect(r1.allowed).toBe(true);
    expect(r2.allowed).toBe(true);
    expect(r3.allowed).toBe(false);
    expect(r3.remaining).toBe(0);
  });

  it("sanitizes input map keys cleanly", () => {
    const clean = sanitizeInputMap({
      "goal!@#": "  test prompt \u0000 ",
      flag: true,
    });
    expect(clean.goal).toBe("test prompt");
    expect(clean.flag).toBe(true);
  });
});
