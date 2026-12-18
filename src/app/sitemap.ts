import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { getEnglishCategories } from "@/config/categories";
import { getPublishedTools } from "@/data/tools";
import { getAllGuides } from "@/data/guides";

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

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.siteUrl;
  const now = new Date("2026-12-10");

  const staticEntries: MetadataRoute.Sitemap = STATIC_PUBLIC_ROUTES.map(
    (route) => ({
      url: `${baseUrl}${route}`,
      lastModified: now,
      changeFrequency: route === "/" || route === "/tools" ? "weekly" : "monthly",
      priority: route === "/" ? 1.0 : route === "/hi" ? 0.9 : 0.7,
      ...(route === "/"
        ? {
            alternates: {
              languages: {
                en: `${baseUrl}/`,
                hi: `${baseUrl}/hi`,
                "x-default": `${baseUrl}/`,
              },
            },
          }
        : {}),
      ...(route === "/hi"
        ? {
            alternates: {
              languages: {
                hi: `${baseUrl}/hi`,
                en: `${baseUrl}/`,
                "x-default": `${baseUrl}/`,
              },
            },
          }
        : {}),
    })
  );

  const categoryEntries: MetadataRoute.Sitemap = getEnglishCategories().map(
    (cat) => ({
      url: `${baseUrl}${cat.canonicalUrl}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    })
  );

  const toolEntries: MetadataRoute.Sitemap = getPublishedTools().map((tool) => ({
    url: `${baseUrl}${tool.canonicalUrl}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: tool.featured ? 0.9 : 0.8,
    ...(tool.alternateLocaleUrl
      ? {
          alternates: {
            languages: {
              [tool.locale]: `${baseUrl}${tool.canonicalUrl}`,
              [tool.locale === "en" ? "hi" : "en"]: `${baseUrl}${tool.alternateLocaleUrl}`,
              "x-default":
                tool.locale === "en"
                  ? `${baseUrl}${tool.canonicalUrl}`
                  : `${baseUrl}${tool.alternateLocaleUrl}`,
            },
          },
        }
      : {}),
  }));

  const guideEntries: MetadataRoute.Sitemap = getAllGuides().map((guide) => ({
    url: `${baseUrl}/guides/${guide.slug}`,
    lastModified: new Date(guide.updatedAt),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    ...staticEntries,
    ...categoryEntries,
    ...toolEntries,
    ...guideEntries,
  ];
}
