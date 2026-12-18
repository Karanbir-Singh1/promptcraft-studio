import { siteConfig } from "@/config/site";
import { SUPPORTED_LOCALES, type AppLocale } from "@/lib/i18n/config";
import type { GuideDefinition, ToolDefinition } from "@/types/tool";

const organizationLogo = {
  "@type": "ImageObject",
  url: `${siteConfig.siteUrl}/logo.png`,
  width: 512,
  height: 512,
};

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.brandName,
    url: siteConfig.siteUrl,
    logo: organizationLogo,
    email: siteConfig.supportEmail,
    description: siteConfig.tagline,
  };
}

export function buildWebSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.brandName,
    url: siteConfig.siteUrl,
    inLanguage: [...SUPPORTED_LOCALES],
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteConfig.siteUrl}/search?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function buildWebPageJsonLd(params: {
  name: string;
  description: string;
  path: string;
  inLanguage?: AppLocale;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: params.name,
    description: params.description,
    url: `${siteConfig.siteUrl}${params.path}`,
    inLanguage: params.inLanguage ?? "en",
  };
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${siteConfig.siteUrl}${item.path}`,
    })),
  };
}

/**
 * Valid WebApplication structured data grounded strictly in visible page properties.
 * Intentionally omits fabricated review scores, aggregateRating, or invented pricing.
 */
export function buildToolWebAppJsonLd(tool: ToolDefinition) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: tool.name,
    description: tool.description,
    url: `${siteConfig.siteUrl}${tool.canonicalUrl}`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript enabled in a modern web browser",
    inLanguage: tool.locale,
    isAccessibleForFree: true,
    publisher: {
      "@type": "Organization",
      name: siteConfig.brandName,
      url: siteConfig.siteUrl,
      logo: organizationLogo,
    },
  };
}

export function buildGuideArticleJsonLd(guide: GuideDefinition) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.seoDescription,
    url: `${siteConfig.siteUrl}/guides/${guide.slug}`,
    datePublished: guide.publishedAt,
    dateModified: guide.updatedAt,
    inLanguage: "en",
    author: {
      "@type": "Organization",
      name: guide.author.name,
      url: `${siteConfig.siteUrl}/about`,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.brandName,
      url: siteConfig.siteUrl,
      logo: organizationLogo,
    },
  };
}
