import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/types/tool";

interface BuildPageMetadataParams {
  title: string;
  description: string;
  canonicalPath: string;
  locale?: Locale;
  alternateLocalePath?: string;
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
  noIndex = false,
  type = "website",
  publishedTime,
  modifiedTime,
}: BuildPageMetadataParams): Metadata {
  const fullCanonical = `${siteConfig.siteUrl}${canonicalPath}`;

  const languages: Record<string, string> = {};
  if (alternateLocalePath) {
    if (locale === "en") {
      languages["en"] = fullCanonical;
      languages["hi"] = `${siteConfig.siteUrl}${alternateLocalePath}`;
      languages["x-default"] = fullCanonical;
    } else {
      languages["hi"] = fullCanonical;
      languages["en"] = `${siteConfig.siteUrl}${alternateLocalePath}`;
      languages["x-default"] = `${siteConfig.siteUrl}${alternateLocalePath}`;
    }
  } else {
    languages[locale] = fullCanonical;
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
      locale: locale === "hi" ? "hi_IN" : "en_US",
      type,
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
      ...(type === "article" && modifiedTime ? { modifiedTime } : {}),
      images: [
        {
          url: `${siteConfig.siteUrl}/opengraph-image`,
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
      images: [`${siteConfig.siteUrl}/opengraph-image`],
    },
  };
}
