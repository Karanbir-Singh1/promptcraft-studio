const DEFAULT_SITE_URL = "https://www.promptcrafts.site";
const DEFAULT_SUPPORT_EMAIL = "hello@promptcrafts.site";

function isPlaceholderHost(hostname: string): boolean {
  const lower = hostname.toLowerCase();
  return lower === "example.com" || lower.endsWith(".example.com");
}

function normalizeSiteUrl(raw?: string): string {
  if (!raw || !raw.trim()) return DEFAULT_SITE_URL;
  try {
    const parsed = new URL(raw.trim());
    if (
      (parsed.protocol !== "https:" && parsed.protocol !== "http:") ||
      isPlaceholderHost(parsed.hostname)
    ) {
      return DEFAULT_SITE_URL;
    }
    return parsed.origin;
  } catch {
    return DEFAULT_SITE_URL;
  }
}

function normalizeSupportEmail(raw?: string): string {
  const trimmed = raw?.trim();
  if (!trimmed || trimmed.toLowerCase().endsWith(".example.com") || trimmed.toLowerCase().endsWith("@example.com")) {
    return DEFAULT_SUPPORT_EMAIL;
  }
  return trimmed;
}

export const siteConfig = {
  brandName: process.env.NEXT_PUBLIC_BRAND_NAME?.trim() || "PromptCraft Studio",
  tagline:
    process.env.NEXT_PUBLIC_BRAND_TAGLINE?.trim() ||
    "Practical AI Tools for Content Creators",
  siteUrl: normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL),
  supportEmail: normalizeSupportEmail(process.env.NEXT_PUBLIC_SUPPORT_EMAIL),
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
      "ca-pub-3256696272897164",
    cmpScriptUrl: process.env.NEXT_PUBLIC_CMP_SCRIPT_URL?.trim() || "",
  },
  features: {
    mediaGeneration: process.env.FEATURE_MEDIA_GENERATION === "true",
    maxDailySessionGenerations: 40,
  },
  nonAffiliationNotice:
    "Independent creator utility platform. Not affiliated with, endorsed by, or an official product of Google, DeepMind, OpenAI, Midjourney, YouTube, or Meta.",
} as const;
