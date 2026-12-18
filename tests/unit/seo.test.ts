import { describe, expect, it } from "vitest";
import { buildPageMetadata } from "@/lib/seo/metadata";
import {
  buildGuideArticleJsonLd,
  buildToolWebAppJsonLd,
} from "@/lib/seo/jsonld";
import { getToolById } from "@/data/tools";
import { getAllGuides } from "@/data/guides";
import sitemap from "@/app/sitemap";
import robots from "@/app/robots";

describe("Technical SEO, Hreflang, JSON-LD & Sitemap", () => {
  it("builds reciprocal hreflang alternates for English and Hindi equivalents", () => {
    const enMeta = buildPageMetadata({
      title: "YouTube Script Generator",
      description: "Write YouTube scripts.",
      canonicalPath: "/tools/youtube-script-generator",
      locale: "en",
      alternateLocalePath: "/hi/tools/youtube-script-generator",
    });

    expect(enMeta.alternates?.canonical).toContain("/tools/youtube-script-generator");
    expect(enMeta.alternates?.languages).toMatchObject({
      en: expect.stringContaining("/tools/youtube-script-generator"),
      hi: expect.stringContaining("/hi/tools/youtube-script-generator"),
      "x-default": expect.stringContaining("/tools/youtube-script-generator"),
    });

    const hiMeta = buildPageMetadata({
      title: "Hindi YouTube Script Generator",
      description: "Write Hindi YouTube scripts.",
      canonicalPath: "/hi/tools/youtube-script-generator",
      locale: "hi",
      alternateLocalePath: "/tools/youtube-script-generator",
    });

    expect(hiMeta.alternates?.languages).toMatchObject({
      hi: expect.stringContaining("/hi/tools/youtube-script-generator"),
      en: expect.stringContaining("/tools/youtube-script-generator"),
      "x-default": expect.stringContaining("/tools/youtube-script-generator"),
    });
  });

  it("produces WebApplication JSON-LD without fabricated ratings or reviews", () => {
    const tool = getToolById("google-flow-prompt-generator")!;
    const jsonld = buildToolWebAppJsonLd(tool) as Record<string, unknown>;
    expect(jsonld["@type"]).toBe("WebApplication");
    expect(jsonld.isAccessibleForFree).toBe(true);
    expect(jsonld.aggregateRating).toBeUndefined();
    expect(jsonld.review).toBeUndefined();
  });

  it("produces valid Article JSON-LD for guides", () => {
    const guide = getAllGuides()[0];
    const jsonld = buildGuideArticleJsonLd(guide) as Record<string, unknown>;
    expect(jsonld["@type"]).toBe("Article");
    expect(jsonld.headline).toBe(guide.title);
    expect(jsonld.datePublished).toBe(guide.publishedAt);
  });

  it("sitemap includes published tools and guides and excludes gated tools and /search", () => {
    const entries = sitemap();
    const urls = entries.map((e) => e.url);

    expect(urls.some((u) => u.endsWith("/tools/google-flow-prompt-generator"))).toBe(true);
    expect(urls.some((u) => u.endsWith("/hi/tools/youtube-script-generator"))).toBe(true);
    expect(urls.some((u) => u.endsWith("/guides/how-to-write-effective-google-flow-prompts"))).toBe(true);

    // Gated and non-indexable exclusions
    expect(urls.some((u) => u.endsWith("/tools/ai-video-generator"))).toBe(false);
    expect(urls.some((u) => u.endsWith("/tools/script-to-video"))).toBe(false);
    expect(urls.some((u) => u.endsWith("/tools/ai-youtube-thumbnail-generator"))).toBe(false);
    expect(urls.some((u) => u.endsWith("/tools/video-voiceover-generator"))).toBe(false);
    expect(urls.some((u) => u.endsWith("/hi/tools/voiceover-generator"))).toBe(false);
    expect(urls.some((u) => u.endsWith("/search"))).toBe(false);
  });

  it("robots.txt disallows /api/ and /search", () => {
    const cfg = robots();
    const rules = Array.isArray(cfg.rules) ? cfg.rules[0] : cfg.rules;
    expect(rules.disallow).toContain("/api/");
    expect(rules.disallow).toContain("/search");
  });
});
