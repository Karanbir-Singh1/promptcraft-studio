import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { siteConfig } from "@/config/site";
import {
  DYNAMIC_HUB_LOCALES,
  getLocaleDir,
  SUPPORTED_LOCALES,
} from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { buildMultilingualToolOutput, detectLanguageDeterministic } from "@/lib/ai/templates/multilingual-builders";
import { buildPageMetadata } from "@/lib/seo/metadata";
import {
  buildGuideArticleJsonLd,
  buildOrganizationJsonLd,
  buildToolWebAppJsonLd,
  buildWebSiteJsonLd,
} from "@/lib/seo/jsonld";
import { getToolById } from "@/data/tools";
import { getAllGuides } from "@/data/guides";
import sitemap from "@/app/sitemap";
import robots from "@/app/robots";

const PRODUCTION_ORIGIN = "https://www.promptcrafts.site";

describe("Technical SEO, Hreflang, JSON-LD & Sitemap", () => {
  it("uses the official production domain and never emits placeholder example.com URLs", () => {
    expect(siteConfig.siteUrl).toBe(PRODUCTION_ORIGIN);
    expect(siteConfig.siteUrl).not.toContain("example.com");
    expect(siteConfig.supportEmail).not.toContain("example.com");

    const org = buildOrganizationJsonLd();
    const website = buildWebSiteJsonLd();
    expect(org.url).toBe(PRODUCTION_ORIGIN);
    expect(org.logo.url).toBe(`${PRODUCTION_ORIGIN}/logo.png`);
    expect(website.url).toBe(PRODUCTION_ORIGIN);
    expect(website.potentialAction.target.urlTemplate).toBe(
      `${PRODUCTION_ORIGIN}/search?q={search_term_string}`
    );
  });

  it("includes all generated brand logo, favicon, manifest, and social preview assets in public/", () => {
    const requiredAssets = [
      "logo.png",
      "favicon.ico",
      "favicon-16x16.png",
      "favicon-32x32.png",
      "favicon-48x48.png",
      "favicon-96x96.png",
      "apple-touch-icon.png",
      "android-chrome-192x192.png",
      "android-chrome-512x512.png",
      "og-image.png",
      "site.webmanifest",
    ];
    for (const asset of requiredAssets) {
      expect(fs.existsSync(path.resolve("public", asset))).toBe(true);
    }

    const meta = buildPageMetadata({
      title: "PromptCraft Studio",
      description: "Creator tools",
      canonicalPath: "/",
    });
    expect(meta.twitter?.images).toEqual([`${PRODUCTION_ORIGIN}/og-image.png`]);
  });

  it("builds reciprocal hreflang alternates and OG/Twitter metadata with the production domain", () => {
    const enMeta = buildPageMetadata({
      title: "YouTube Script Generator",
      description: "Write YouTube scripts.",
      canonicalPath: "/tools/youtube-script-generator",
      locale: "en",
      alternateLocalePath: "/hi/tools/youtube-script-generator",
    });

    expect(enMeta.alternates?.canonical).toBe(
      `${PRODUCTION_ORIGIN}/tools/youtube-script-generator`
    );
    expect(enMeta.openGraph?.url).toBe(
      `${PRODUCTION_ORIGIN}/tools/youtube-script-generator`
    );
    expect(enMeta.alternates?.languages).toMatchObject({
      en: `${PRODUCTION_ORIGIN}/tools/youtube-script-generator`,
      hi: `${PRODUCTION_ORIGIN}/hi/tools/youtube-script-generator`,
      "x-default": `${PRODUCTION_ORIGIN}/tools/youtube-script-generator`,
    });

    const hiMeta = buildPageMetadata({
      title: "Hindi YouTube Script Generator",
      description: "Write Hindi YouTube scripts.",
      canonicalPath: "/hi/tools/youtube-script-generator",
      locale: "hi",
      alternateLocalePath: "/tools/youtube-script-generator",
    });

    expect(hiMeta.alternates?.canonical).toBe(
      `${PRODUCTION_ORIGIN}/hi/tools/youtube-script-generator`
    );
    expect(hiMeta.alternates?.languages).toMatchObject({
      hi: `${PRODUCTION_ORIGIN}/hi/tools/youtube-script-generator`,
      en: `${PRODUCTION_ORIGIN}/tools/youtube-script-generator`,
      "x-default": `${PRODUCTION_ORIGIN}/tools/youtube-script-generator`,
    });
  });

  it("produces WebApplication JSON-LD without fabricated ratings or reviews", () => {
    const tool = getToolById("google-flow-prompt-generator")!;
    const jsonld = buildToolWebAppJsonLd(tool) as Record<string, unknown>;
    expect(jsonld["@type"]).toBe("WebApplication");
    expect(jsonld.url).toBe(`${PRODUCTION_ORIGIN}/tools/google-flow-prompt-generator`);
    expect(jsonld.isAccessibleForFree).toBe(true);
    expect(jsonld.aggregateRating).toBeUndefined();
    expect(jsonld.review).toBeUndefined();
  });

  it("produces valid Article JSON-LD for guides", () => {
    const guide = getAllGuides()[0];
    const jsonld = buildGuideArticleJsonLd(guide) as Record<string, unknown>;
    expect(jsonld["@type"]).toBe("Article");
    expect(jsonld.url).toBe(`${PRODUCTION_ORIGIN}/guides/${guide.slug}`);
    expect(jsonld.headline).toBe(guide.title);
    expect(jsonld.datePublished).toBe(guide.publishedAt);
  });

  it("sitemap uses production domain for all entries, has no duplicates, and excludes gated tools and /search", () => {
    const entries = sitemap();
    const urls = entries.map((e) => e.url);

    // 71 original + 12 localized hubs + 2 new categories + 22 new multilingual tools = 107
    expect(urls.length).toBe(107);
    expect(new Set(urls).size).toBe(urls.length);

    for (const loc of DYNAMIC_HUB_LOCALES) {
      expect(urls).toContain(`${PRODUCTION_ORIGIN}/${loc}`);
    }
    expect(urls).toContain(`${PRODUCTION_ORIGIN}/category/writing-tools`);
    expect(urls).toContain(`${PRODUCTION_ORIGIN}/category/language-tools`);
    expect(urls).toContain(`${PRODUCTION_ORIGIN}/tools/language-translator`);
    expect(urls).toContain(`${PRODUCTION_ORIGIN}/tools/chatgpt-prompt-generator`);

    for (const entry of entries) {
      expect(entry.url.startsWith(`${PRODUCTION_ORIGIN}/`)).toBe(true);
      expect(entry.url).not.toContain("example.com");
      if (entry.alternates?.languages) {
        for (const altUrl of Object.values(entry.alternates.languages)) {
          expect(String(altUrl).startsWith(`${PRODUCTION_ORIGIN}/`)).toBe(true);
          expect(String(altUrl)).not.toContain("example.com");
        }
      }
    }

    expect(urls).toContain(`${PRODUCTION_ORIGIN}/tools/google-flow-prompt-generator`);
    expect(urls).toContain(`${PRODUCTION_ORIGIN}/hi/tools/youtube-script-generator`);
    expect(urls).toContain(
      `${PRODUCTION_ORIGIN}/guides/how-to-write-effective-google-flow-prompts`
    );

    // Gated and non-indexable exclusions
    expect(urls.some((u) => u.endsWith("/tools/ai-video-generator"))).toBe(false);
    expect(urls.some((u) => u.endsWith("/tools/script-to-video"))).toBe(false);
    expect(urls.some((u) => u.endsWith("/tools/ai-youtube-thumbnail-generator"))).toBe(false);
    expect(urls.some((u) => u.endsWith("/tools/video-voiceover-generator"))).toBe(false);
    expect(urls.some((u) => u.endsWith("/hi/tools/voiceover-generator"))).toBe(false);
    expect(urls.some((u) => u.endsWith("/search"))).toBe(false);
  });

  it("robots.txt disallows /api/ and /search and points to the production sitemap", () => {
    const cfg = robots();
    const rules = Array.isArray(cfg.rules) ? cfg.rules[0] : cfg.rules;
    expect(rules.disallow).toContain("/api/");
    expect(rules.disallow).toContain("/search");
    expect(cfg.sitemap).toBe(`${PRODUCTION_ORIGIN}/sitemap.xml`);
  });

  it("configures public/ads.txt and AdSense publisher ID without enabling manual AdSlot units", () => {
    const adsTxt = fs
      .readFileSync(path.resolve("public", "ads.txt"), "utf8")
      .trim();
    expect(adsTxt).toBe(
      "google.com, pub-3256696272897164, DIRECT, f08c47fec0942fa0"
    );
    expect(siteConfig.ads.publisherId).toBe("ca-pub-3256696272897164");
    expect(siteConfig.ads.enabled).toBe(false);
  });

  it("supports all 14 international languages with RTL Arabic and functional multilingual tools", () => {
    expect(SUPPORTED_LOCALES.length).toBe(14);
    expect(getLocaleDir("ar")).toBe("rtl");
    expect(getLocaleDir("en")).toBe("ltr");
    for (const loc of SUPPORTED_LOCALES) {
      const dict = getDictionary(loc);
      expect(dict.hub.h1.length).toBeGreaterThan(5);
    }

    expect(detectLanguageDeterministic("مرحبا بكم في المنصة").code).toBe("ar");
    expect(detectLanguageDeterministic("नमस्ते क्रिएटर टूल्स").code).toBe("hi");
    expect(detectLanguageDeterministic("ਪੰਜਾਬੀ ਵਿੱਚ ਮੁਫ਼ਤ ਟੂਲ").code).toBe("pa");
    expect(detectLanguageDeterministic("Herramientas gratuitas para creadores en español").code).toBe("es");

    const translit = buildMultilingualToolOutput("transliteration-tool", {
      sourceText: "नमस्ते",
      scriptDirection: "Devanagari (Hindi) to Latin",
    });
    expect(translit.toLowerCase()).toContain("namaste");

    const claude = buildMultilingualToolOutput("claude-prompt-generator", {
      task: "Edit technical draft",
      outputLanguage: "German",
    });
    expect(claude).toContain("<output_language>German</output_language>");
  });
});
