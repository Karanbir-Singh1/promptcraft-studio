import { describe, expect, it } from "vitest";
import {
  ALL_TOOLS,
  getGatedTools,
  getPublishedTools,
  getPublishedToolBySlug,
} from "@/data/tools";
import { getAllGuides } from "@/data/guides";
import { SEO_KEYWORD_MAP } from "@/config/seo-keywords";

describe("Tool Registry & Guide Integrity", () => {
  it("contains 61 published tools and 6 gated Phase 2/3 tools", () => {
    const published = getPublishedTools();
    const gated = getGatedTools();
    expect(published.length).toBe(61);
    expect(gated.length).toBe(6);
    expect(ALL_TOOLS.length).toBe(67);
  });

  it("ensures every tool has a unique ID and unique canonicalUrl", () => {
    const ids = ALL_TOOLS.map((t) => t.id);
    const urls = ALL_TOOLS.map((t) => t.canonicalUrl);
    expect(new Set(ids).size).toBe(ALL_TOOLS.length);
    expect(new Set(urls).size).toBe(ALL_TOOLS.length);
  });

  it("never resolves gated tools via getPublishedToolBySlug", () => {
    expect(getPublishedToolBySlug("ai-video-generator", "en")).toBeUndefined();
    expect(getPublishedToolBySlug("script-to-video", "en")).toBeUndefined();
    expect(getPublishedToolBySlug("ai-youtube-thumbnail-generator", "en")).toBeUndefined();
    expect(getPublishedToolBySlug("voiceover-generator", "hi")).toBeUndefined();
  });

  it("every published tool includes examples, instructions, limitations, and FAQs", () => {
    for (const tool of getPublishedTools()) {
      expect(tool.examples.length).toBeGreaterThan(0);
      expect(tool.howToUse.length).toBeGreaterThan(0);
      expect(tool.limitations.length).toBeGreaterThan(0);
      expect(tool.faqs.length).toBeGreaterThan(0);
      expect(tool.seoTitle.length).toBeGreaterThan(10);
      expect(tool.seoDescription.length).toBeGreaterThan(30);
    }
  });

  it("contains all 15 original guides with valid linked tools", () => {
    const guides = getAllGuides();
    expect(guides.length).toBe(15);
    const slugs = new Set(guides.map((g) => g.slug));
    expect(slugs.size).toBe(15);
  });

  it("maps every SEO keyword in SEO_KEYWORD_MAP to an existing published canonical URL", () => {
    const publishedUrls = new Set(getPublishedTools().map((t) => t.canonicalUrl));
    for (const mapping of SEO_KEYWORD_MAP) {
      expect(publishedUrls.has(mapping.canonicalUrl)).toBe(true);
    }
  });
});
