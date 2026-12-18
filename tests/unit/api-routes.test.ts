// @vitest-environment node
import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { NextRequest } from "next/server";
import { POST as generatePost } from "@/app/api/generate/route";
import { POST as imagePost } from "@/app/api/image-to-prompt/route";
import { POST as contactPost } from "@/app/api/contact/route";
import { GET as adsTxtGet } from "@/app/ads.txt/route";

describe("API Routes & ads.txt Integration", () => {
  it("POST /api/generate returns template output and graceful AI fallback when key missing", async () => {
    const req1 = new NextRequest("http://localhost:3000/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-forwarded-for": "10.0.0.1" },
      body: JSON.stringify({
        toolId: "veo-prompt-generator",
        mode: "template",
        locale: "en",
        inputs: {
          subject: "A potter shaping wet clay",
          action: "centers the spinning stoneware bowl",
          aspectRatio: "16:9",
          duration: "8s",
        },
      }),
    });

    const res1 = await generatePost(req1);
    expect(res1.status).toBe(200);
    const data1 = await res1.json();
    expect(data1.modeUsed).toBe("template");
    expect(data1.output).toContain("A potter shaping wet clay");

    // AI mode without GEMINI_API_KEY falls back cleanly instead of crashing
    const prevKey = process.env.GEMINI_API_KEY;
    delete process.env.GEMINI_API_KEY;
    const req2 = new NextRequest("http://localhost:3000/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-forwarded-for": "10.0.0.2" },
      body: JSON.stringify({
        toolId: "veo-prompt-generator",
        mode: "ai",
        locale: "en",
        inputs: {
          subject: "A potter shaping wet clay",
          action: "centers the spinning stoneware bowl",
        },
      }),
    });
    const res2 = await generatePost(req2);
    expect(res2.status).toBe(200);
    const data2 = await res2.json();
    expect(data2.modeUsed).toBe("template-fallback");
    expect(data2.notice).toContain("GEMINI_API_KEY");
    if (prevKey) process.env.GEMINI_API_KEY = prevKey;
  });

  it("POST /api/generate rejects missing required fields, gated tools, and unsafe prompts", async () => {
    const missingFieldReq = new NextRequest("http://localhost:3000/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-forwarded-for": "10.0.0.3" },
      body: JSON.stringify({
        toolId: "ai-prompt-generator",
        mode: "template",
        inputs: { goal: "   " },
      }),
    });
    expect((await generatePost(missingFieldReq)).status).toBe(400);

    const gatedReq = new NextRequest("http://localhost:3000/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-forwarded-for": "10.0.0.4" },
      body: JSON.stringify({
        toolId: "ai-video-generator-gated",
        mode: "template",
        inputs: {},
      }),
    });
    expect((await generatePost(gatedReq)).status).toBe(404);

    const unsafeReq = new NextRequest("http://localhost:3000/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-forwarded-for": "10.0.0.5" },
      body: JSON.stringify({
        toolId: "ai-prompt-generator",
        mode: "template",
        inputs: { goal: "Generate a non-consensual deepfake face swap" },
      }),
    });
    expect((await generatePost(unsafeReq)).status).toBe(422);
  });

  it("POST /api/image-to-prompt enforces permission, valid magic bytes, and succeeds on valid PNG", async () => {
    // Missing permission
    const fd1 = new FormData();
    fd1.append("hasPermission", "false");
    fd1.append("targetFormat", "Natural Descriptive");
    const req1 = new NextRequest("http://localhost:3000/api/image-to-prompt", {
      method: "POST",
      headers: { "x-forwarded-for": "10.0.1.1" },
      body: fd1,
    });
    expect((await imagePost(req1)).status).toBe(400);

    // Invalid file signature (text masquerading as PNG)
    const fd2 = new FormData();
    fd2.append("hasPermission", "true");
    fd2.append("targetFormat", "Natural Descriptive");
    fd2.append("image", new File(["not-a-real-png"], "fake.png", { type: "image/png" }));
    const req2 = new NextRequest("http://localhost:3000/api/image-to-prompt", {
      method: "POST",
      headers: { "x-forwarded-for": "10.0.1.2" },
      body: fd2,
    });
    expect((await imagePost(req2)).status).toBe(400);

    // Valid PNG magic header bytes
    const pngBytes = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00, 0x00, 0x0d]);
    const fd3 = new FormData();
    fd3.append("hasPermission", "true");
    fd3.append("targetFormat", "Natural Descriptive");
    fd3.append("dominantColors", "#1e293b, #f59e0b");
    fd3.append("aspectRatioLabel", "16:9");
    fd3.append("image", new File([pngBytes], "valid.png", { type: "image/png" }));
    const req3 = new NextRequest("http://localhost:3000/api/image-to-prompt", {
      method: "POST",
      headers: { "x-forwarded-for": "10.0.1.3" },
      body: fd3,
    });
    const res3 = await imagePost(req3);
    expect(res3.status).toBe(200);
    const body3 = await res3.json();
    expect(body3.output).toContain("#1e293b, #f59e0b");
  });

  it("POST /api/contact validates inputs and handles submissions", async () => {
    const badReq = new NextRequest("http://localhost:3000/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-forwarded-for": "10.0.2.1" },
      body: JSON.stringify({ name: "A", email: "bad", subject: "x", category: "Bug Report", message: "short" }),
    });
    expect((await contactPost(badReq)).status).toBe(400);

    const okReq = new NextRequest("http://localhost:3000/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-forwarded-for": "10.0.2.2" },
      body: JSON.stringify({
        name: "Rohan Sharma",
        email: "rohan@example.com",
        category: "Tool Suggestion",
        subject: "Hindi Documentary Presets",
        message: "Would love additional history presets inside the Hindi documentary script tool.",
      }),
    });
    const res = await contactPost(okReq);
    expect(res.status).toBe(200);
    expect((await res.json()).success).toBe(true);
  });

  it("GET /ads.txt returns 404 when no publisher ID is configured and 200 when set", async () => {
    const prev = process.env.ADSENSE_PUBLISHER_ID;
    const prevPub = process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID;
    delete process.env.ADSENSE_PUBLISHER_ID;
    delete process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID;

    const r404 = await adsTxtGet();
    expect(r404.status).toBe(404);

    process.env.ADSENSE_PUBLISHER_ID = "pub-1234567890123456";
    const r200 = await adsTxtGet();
    expect(r200.status).toBe(200);
    expect(await r200.text()).toContain("google.com, pub-1234567890123456, DIRECT, f08c47fec0942fa0");

    if (prev) process.env.ADSENSE_PUBLISHER_ID = prev;
    else delete process.env.ADSENSE_PUBLISHER_ID;
    if (prevPub) process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID = prevPub;
  });
});
