import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "@/app/globals.css";
import { siteConfig } from "@/config/site";
import { fontClassNames } from "@/lib/fonts";
import {
  ADSENSE_ELIGIBLE_LOCALES,
  DYNAMIC_HUB_LOCALES,
  getLocaleDir,
  isDynamicHubLocale,
} from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { ThemeInitScript, ThemeProvider } from "@/components/layout/ThemeProvider";
import { LanguageProvider } from "@/components/i18n/LanguageProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ConsentBanner } from "@/components/consent/ConsentBanner";
import {
  ConsentModeInitScript,
  getSerializedSearchTools,
  ShellAnalyticsAndAdScripts,
} from "@/components/layout/ShellScripts";

export const dynamicParams = false;

export async function generateStaticParams() {
  return DYNAMIC_HUB_LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isDynamicHubLocale(locale)) return {};
  const dict = getDictionary(locale);

  return {
    metadataBase: new URL(siteConfig.siteUrl),
    title: {
      default: dict.hub.seoTitle,
      template: `%s | ${siteConfig.brandName}`,
    },
    description: dict.hub.seoDescription,
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
        { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
        { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
        { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
        { url: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      ],
      shortcut: [{ url: "/favicon.ico" }],
      apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    },
    manifest: "/site.webmanifest",
    verification: {
      ...(siteConfig.verification.google ? { google: siteConfig.verification.google } : {}),
      ...(siteConfig.verification.bing
        ? { other: { "msvalidate.01": siteConfig.verification.bing } }
        : {}),
    },
    other: siteConfig.ads.publisherId
      ? { "google-adsense-account": siteConfig.ads.publisherId }
      : undefined,
  };
}

export default async function LocalizedRootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!isDynamicHubLocale(locale)) {
    notFound();
  }

  const dir = getLocaleDir(locale);
  const searchTools = getSerializedSearchTools();
  const isAdSenseEligible = ADSENSE_ELIGIBLE_LOCALES.has(locale);

  return (
    <html
      lang={locale}
      dir={dir}
      className={`dark ${fontClassNames} h-full`}
      suppressHydrationWarning
    >
      <head>
        <ThemeInitScript />
        <ConsentModeInitScript />
        {isAdSenseEligible && (
          <script
            async
            src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3256696272897164"
            crossOrigin="anonymous"
          />
        )}
      </head>
      <body className="flex min-h-full flex-col bg-[#f8f9fc] text-[#0b0f19] selection:bg-[#C9A96E]/30 selection:text-white dark:bg-[#050507] dark:text-[#F5F5F7]">
        <ShellAnalyticsAndAdScripts />
        <ThemeProvider>
          <LanguageProvider initialLocale={locale}>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-[#C9A96E] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#050507]"
            >
              Skip to main content
            </a>
            <Header searchTools={searchTools} locale={locale} />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
            <ConsentBanner />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
