import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { LANGUAGES } from "@/lib/i18n/config";
import type { Locale } from "@/types/tool";

interface BuildPageMetadataParams {
  title: string;
  description: string;
  canonicalPath: string;
  locale?: Locale;
  alternateLocalePath?: string;
  languagesOverride?: Record<string, string>;
  noIndex?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
}

export function buildPageMetadata({
  title,
  description,
  canonicalPath,
  locale = "en",
  alternateLocalePath,
  languagesOverride,
  noIndex = false,
  type = "website",
  publishedTime,
  modifiedTime,
}: BuildPageMetadataParams): Metadata {
  const fullCanonical = `${siteConfig.siteUrl}${canonicalPath}`;

  const languages: Record<string, string> = languagesOverride
    ? { ...languagesOverride }
    : {};
  if (!languagesOverride) {
    if (alternateLocalePath) {
      if (locale === "en") {
        languages["en"] = fullCanonical;
        languages["hi"] = `${siteConfig.siteUrl}${alternateLocalePath}`;
        languages["x-default"] = fullCanonical;
      } else {
        languages[locale] = fullCanonical;
        languages["en"] = `${siteConfig.siteUrl}${alternateLocalePath}`;
        languages["x-default"] = `${siteConfig.siteUrl}${alternateLocalePath}`;
      }
    } else {
      languages[locale] = fullCanonical;
    }
  }

  return {
    metadataBase: new URL(siteConfig.siteUrl),
    title,
    description,
    alternates: {
      canonical: fullCanonical,
      languages,
    },
    robots: noIndex
      ? { index: false, follow: true, nocache: true }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-snippet": -1,
            "max-image-preview": "large",
          },
        },
    openGraph: {
      title,
      description,
      url: fullCanonical,
      siteName: siteConfig.brandName,
      locale: LANGUAGES[locale]?.ogLocale ?? "en_US",
      type,
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
      ...(type === "article" && modifiedTime ? { modifiedTime } : {}),
      images: [
        {
          url: `${siteConfig.siteUrl}/og-image.png`,
          width: 1200,
          height: 630,
          alt: `${title} — ${siteConfig.brandName}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${siteConfig.siteUrl}/og-image.png`],
    },
  };
}
