function normalizeSiteUrl(raw?: string): string {
  const fallback = "https://promptcraft.example.com";
  if (!raw || !raw.trim()) return fallback;
  try {
    const parsed = new URL(raw.trim());
    return parsed.origin;
  } catch {
    return fallback;
  }
}

export const siteConfig = {
  brandName: process.env.NEXT_PUBLIC_BRAND_NAME?.trim() || "PromptCraft Studio",
  tagline:
    process.env.NEXT_PUBLIC_BRAND_TAGLINE?.trim() ||
    "Practical AI Tools for Content Creators",
  siteUrl: normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL),
  supportEmail:
    process.env.NEXT_PUBLIC_SUPPORT_EMAIL?.trim() ||
    "hello@promptcraft.example.com",
  defaultLocale: "en" as const,
  locales: ["en", "hi"] as const,
  editorialTeam: {
    name: "PromptCraft Editorial Team",
    role: "Creator Workflow & Prompt Engineering Desk",
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GSC_VERIFICATION?.trim() || undefined,
    bing: process.env.NEXT_PUBLIC_BING_VERIFICATION?.trim() || undefined,
  },
  analytics: {
    gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || "",
  },
  ads: {
    enabled: process.env.NEXT_PUBLIC_ADS_ENABLED === "true",
    publisherId:
      process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID?.trim() ||
      process.env.ADSENSE_PUBLISHER_ID?.trim() ||
      "",
    cmpScriptUrl: process.env.NEXT_PUBLIC_CMP_SCRIPT_URL?.trim() || "",
  },
  features: {
    mediaGeneration: process.env.FEATURE_MEDIA_GENERATION === "true",
    maxDailySessionGenerations: 40,
  },
  nonAffiliationNotice:
    "Independent creator utility platform. Not affiliated with, endorsed by, or an official product of Google, DeepMind, OpenAI, Midjourney, YouTube, or Meta.",
} as const;
