import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { getEnglishCategories } from "@/config/categories";
import { getPublishedTools } from "@/data/tools";
import { getAllGuides } from "@/data/guides";
import {
  DYNAMIC_HUB_LOCALES,
  getAllHubHreflangMap,
} from "@/lib/i18n/config";

const STATIC_PUBLIC_ROUTES = [
  "/",
  "/tools",
  "/guides",
  "/hi",
  "/about",
  "/contact",
  "/privacy-policy",
  "/terms-of-service",
  "/disclaimer",
  "/cookie-policy",
  "/acceptable-use-policy",
  "/editorial-policy",
  "/dmca-copyright",
];

function toAbsoluteUrl(baseUrl: string, path: string): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  if (normalizedPath === "/") {
    return `${baseUrl}/`;
  }
  return `${baseUrl}${normalizedPath.replace(/\/+$/, "")}`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.siteUrl;
  const now = new Date("2026-12-10");
  const hubHreflangs = getAllHubHreflangMap(baseUrl);

  const staticEntries: MetadataRoute.Sitemap = STATIC_PUBLIC_ROUTES.map(
    (route) => ({
      url: toAbsoluteUrl(baseUrl, route),
      lastModified: now,
      changeFrequency: route === "/" || route === "/tools" ? "weekly" : "monthly",
      priority: route === "/" ? 1.0 : route === "/hi" ? 0.9 : 0.7,
      ...(route === "/" || route === "/hi"
        ? {
            alternates: {
              languages: hubHreflangs,
            },
          }
        : {}),
    })
  );

  const localizedHubEntries: MetadataRoute.Sitemap = DYNAMIC_HUB_LOCALES.map(
    (locale) => ({
      url: toAbsoluteUrl(baseUrl, `/${locale}`),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: {
        languages: hubHreflangs,
      },
    })
  );

  const categoryEntries: MetadataRoute.Sitemap = getEnglishCategories().map(
    (cat) => ({
      url: toAbsoluteUrl(baseUrl, cat.canonicalUrl),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    })
  );

  const toolEntries: MetadataRoute.Sitemap = getPublishedTools().map((tool) => ({
    url: toAbsoluteUrl(baseUrl, tool.canonicalUrl),
    lastModified: now,
    changeFrequency: "weekly",
    priority: tool.featured ? 0.9 : 0.8,
    ...(tool.alternateLocaleUrl
      ? {
          alternates: {
            languages: {
              [tool.locale]: toAbsoluteUrl(baseUrl, tool.canonicalUrl),
              [tool.locale === "en" ? "hi" : "en"]: toAbsoluteUrl(
                baseUrl,
                tool.alternateLocaleUrl
              ),
              "x-default":
                tool.locale === "en"
                  ? toAbsoluteUrl(baseUrl, tool.canonicalUrl)
                  : toAbsoluteUrl(baseUrl, tool.alternateLocaleUrl),
            },
          },
        }
      : {}),
  }));

  const guideEntries: MetadataRoute.Sitemap = getAllGuides().map((guide) => ({
    url: toAbsoluteUrl(baseUrl, `/guides/${guide.slug}`),
    lastModified: new Date(guide.updatedAt),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const allEntries = [
    ...staticEntries,
    ...localizedHubEntries,
    ...categoryEntries,
    ...toolEntries,
    ...guideEntries,
  ];

  // Deduplicate by URL to ensure sitemap never contains duplicate entries
  const seen = new Set<string>();
  return allEntries.filter((entry) => {
    if (seen.has(entry.url)) return false;
    seen.add(entry.url);
    return true;
  });
}
